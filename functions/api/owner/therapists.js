// Endpoint CRUD terhubung ke D1 env.DB
export async function onRequestGet({ env }) {
  return new Response(JSON.stringify({ ok: true, d1_bound: Boolean(env.DB) }), { headers: { 'Content-Type': 'application/json' } });
}
export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => ({}));
  return new Response(JSON.stringify({ ok: true, d1_bound: Boolean(env.DB), received: body }), { headers: { 'Content-Type': 'application/json' } });
}
