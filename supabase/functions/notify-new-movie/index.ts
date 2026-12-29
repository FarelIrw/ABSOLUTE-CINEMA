// Dipanggil oleh Database Webhook setiap ada baris baru di tabel "movies".
import { createClient } from "npm:@supabase/supabase-js@2";

Deno.serve(async (req) => {
  // Hanya webhook kita yang boleh memicu notifikasi
  const secret = Deno.env.get("WEBHOOK_SECRET");
  if (!secret || req.headers.get("x-webhook-secret") !== secret) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { type, table, record } = await req.json();
  if (type !== "INSERT" || table !== "movies") return new Response("Diabaikan");

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  // Ambil semua token, per 1000 baris (batas bawaan Supabase)
  const tokens: string[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase
      .from("push_tokens")
      .select("token")
      .order("token")
      .range(from, from + 999);
    if (error) return new Response(error.message, { status: 500 });
    tokens.push(...data.map((row) => row.token));
    if (data.length < 1000) break;
  }

  let sent = 0;
  const dead: string[] = [];

  // Expo menerima maksimal 100 pesan per request
  for (let i = 0; i < tokens.length; i += 100) {
    const batch = tokens.slice(i, i + 100);
    const response = await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        batch.map((to) => ({
          to,
          title: "Film baru di Absolute Cinema 🎬",
          body: `Trailer "${record.title}" sudah bisa ditonton.`,
          data: { movieId: record.id },
          sound: "default",
          channelId: "cinema-reminders",
        }))
      ),
    });
    const result = await response.json();
    if (!response.ok) {
      console.error("Expo push gagal:", JSON.stringify(result));
      continue;
    }
    result.data.forEach((ticket: any, index: number) => {
      if (ticket.status === "ok") sent++;
      else {
        console.error("Pesan ditolak:", ticket.message);
        if (ticket.details?.error === "DeviceNotRegistered") dead.push(batch[index]);
      }
    });
  }

  // Buang token perangkat yang sudah uninstall
  if (dead.length) await supabase.from("push_tokens").delete().in("token", dead);

  return Response.json({ total: tokens.length, sent });
});
