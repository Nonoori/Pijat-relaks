export async function onRequestGet({ env }) {
  if (!env.DB) return new Response(JSON.stringify({ ok: true, mode: 'demo-local' }));
  const settings = await env.DB.prepare("SELECT * FROM app_settings WHERE id = 1").first();
  const { results: plans } = await env.DB.prepare("SELECT * FROM plans WHERE is_active = 1").all();
  return new Response(JSON.stringify({ ok: true, settings, plans }), { headers: { 'Content-Type': 'application/json' } });
}
