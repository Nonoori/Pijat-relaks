export async function onRequestGet({ request, env }) {
  const slug = new URL(request.url).searchParams.get('slug') || 'pijat-relaks-bkt';
  if (!env.DB) return new Response(JSON.stringify({ ok: true, mode: 'demo-local', slug }));
  const biz = await env.DB.prepare("SELECT * FROM businesses WHERE slug = ? LIMIT 1").bind(slug).first();
  if (!biz) return new Response(JSON.stringify({ ok: false, error: 'Bisnis tidak ditemukan' }), { status: 404 });
  const { results: services } = await env.DB.prepare("SELECT * FROM services WHERE business_id = ? AND is_active = 1").bind(biz.id).all();
  const { results: therapists } = await env.DB.prepare("SELECT id, name, address, lat, lng FROM users WHERE business_id = ? AND role = 'terapis'").bind(biz.id).all();
  return new Response(JSON.stringify({ ok: true, biz, services, therapists }), { headers: { 'Content-Type': 'application/json' } });
}
