export async function onRequestPost({ request, env }) {
  try {
    const { id, status } = await request.json();
    if (!env.DB) return new Response(JSON.stringify({ ok: true, mode: 'demo-local' }));
    await env.DB.prepare("UPDATE bookings SET status = ? WHERE id = ?").bind(status, id).run();
    return new Response(JSON.stringify({ ok: true, id, status }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}
