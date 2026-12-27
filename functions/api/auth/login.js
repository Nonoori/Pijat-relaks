export async function onRequestPost({ request, env }) {
  try {
    const { identifier, password } = await request.json();
    if (!env.DB) {
      return new Response(JSON.stringify({ ok: false, mode: 'demo-local', message: 'D1 belum dibind; gunakan mode demo lokal.' }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    const user = await env.DB.prepare(
      "SELECT id, business_id, role, name, email, wa, ref_code, wallet_balance, trx_month FROM users WHERE (email = ? OR wa = ?) AND password_hash = ? LIMIT 1"
    ).bind(identifier, identifier, password).first();
    if (!user) return new Response(JSON.stringify({ ok: false, error: 'Email/WA atau password salah' }), { status: 401 });
    return new Response(JSON.stringify({ ok: true, user }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}
