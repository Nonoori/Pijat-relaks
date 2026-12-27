export async function onRequestPost({ request, env }) {
  try {
    const { name, businessName, slug, email, wa, password, address } = await request.json();
    if (!env.DB) return new Response(JSON.stringify({ ok: true, mode: 'demo-local' }));
    const ownerId = 'USR-' + Date.now();
    const bizId = 'BIZ-' + Date.now();
    await env.DB.prepare("INSERT INTO businesses (id, owner_id, plan_id, slug, name, address, wa_help, hero_title, hero_subtitle) VALUES (?,?,?,?,?,?,?,?,?)")
      .bind(bizId, ownerId, 'PLN-FREE', slug, businessName, address, wa, businessName, 'Layanan pijat profesional & terpercaya.').run();
    await env.DB.prepare("INSERT INTO users (id, business_id, role, name, email, wa, password_hash, address, ref_code) VALUES (?,?,?,?,?,?,?,?,?)")
      .bind(ownerId, bizId, 'owner', name, email, wa, password, address, slug.toUpperCase().slice(0,8)).run();
    return new Response(JSON.stringify({ ok: true, ownerId, bizId, slug }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}
