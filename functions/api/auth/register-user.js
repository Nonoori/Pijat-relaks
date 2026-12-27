export async function onRequestPost({ request, env }) {
  try {
    const { businessId, name, email, wa, password, address, referredBy } = await request.json();
    if (!env.DB) return new Response(JSON.stringify({ ok: true, mode: 'demo-local' }));
    const id = 'CST-' + Date.now();
    const refCode = (name.split(' ')[0] || 'USER').toUpperCase().slice(0,5) + String(Date.now()).slice(-3);
    await env.DB.prepare("INSERT INTO users (id, business_id, role, name, email, wa, password_hash, address, ref_code, referred_by) VALUES (?,?,?,?,?,?,?,?,?,?)")
      .bind(id, businessId, 'pelanggan', name, email, wa, password, address, refCode, referredBy || '').run();
    return new Response(JSON.stringify({ ok: true, id, refCode }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}
