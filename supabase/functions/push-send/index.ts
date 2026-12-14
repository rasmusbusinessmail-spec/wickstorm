// push-send: runs every 5 minutes (pg_cron). Sends due reminders from push_queue, then deletes them.
// VAPID keys are made here on first run and kept in push_cfg (server-only), so the private key never leaves the server.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "jsr:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
let lastErr = "";
const cfg = async (k: string) => { const r = await db.from("push_cfg").select("v").eq("k", k).maybeSingle(); if (r.error) lastErr = r.error.message; return r.data?.v as string | undefined; };

Deno.serve(async (req) => {
  const cron = await cfg("cron");
  if (!cron || req.headers.get("x-cron") !== cron) return new Response(JSON.stringify({ no: 1, err: lastErr }), { status: 401 });
  let pub = await cfg("vapid_public"), priv = await cfg("vapid_private");
  if (!pub || !priv) {
    const k = webpush.generateVAPIDKeys();
    await db.from("push_cfg").upsert([{ k: "vapid_public", v: k.publicKey }, { k: "vapid_private", v: k.privateKey }]);
    pub = k.publicKey; priv = k.privateKey;
  }
  webpush.setVapidDetails("https://rasmusbusinessmail-spec.github.io/wickstorm/", pub, priv);
  const now = new Date().toISOString();
  const { data: due } = await db.from("push_queue").select("device_id,kind,at,title,body").lte("at", now).order("at").limit(500);
  // one notification per device per run: the newest due one; the rest of that device's due items are dropped
  const pick = new Map<string, any>();
  for (const r of due ?? []) pick.set(r.device_id, r);
  let sent = 0, gone = 0;
  for (const [id, r] of pick) {
    const { data: d } = await db.from("push_devices").select("endpoint,p256dh,auth").eq("id", id).maybeSingle();
    if (d) {
      try {
        await webpush.sendNotification({ endpoint: d.endpoint, keys: { p256dh: d.p256dh, auth: d.auth } },
          JSON.stringify({ title: r.title, body: r.body, tag: r.kind }), { TTL: 3600 * 6 });
        sent++;
        await db.from("push_devices").update({ sent_at: now }).eq("id", id);
      } catch (e: any) {
        if (e?.statusCode === 404 || e?.statusCode === 410) { await db.from("push_devices").delete().eq("id", id); gone++; }
      }
    }
    await db.from("push_queue").delete().eq("device_id", id).lte("at", now);
  }
  return new Response(JSON.stringify({ due: due?.length ?? 0, sent, gone }), { headers: { "Content-Type": "application/json" } });
});
