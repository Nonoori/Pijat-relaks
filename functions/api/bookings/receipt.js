export async function onRequestGet({ request, env }) {
  const id = new URL(request.url).searchParams.get('id');
  if (!env.DB) return new Response(JSON.stringify({ ok: true, mode: 'demo-local', id }));
  const booking = await env.DB.prepare("SELECT * FROM bookings WHERE id = ?").bind(id).first();
  if (!booking) return new Response(JSON.stringify({ ok: false, error: 'Order tidak ditemukan' }), { status: 404 });
  const biz = await env.DB.prepare("SELECT name, logo_url, address, wa_help, business_rules FROM businesses WHERE id = ?").bind(booking.business_id).first();
  return new Response(JSON.stringify({ ok: true, booking, biz }), { headers: { 'Content-Type': 'application/json' } });
}
