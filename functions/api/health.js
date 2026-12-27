export async function onRequestGet({ env }) {
  return new Response(JSON.stringify({
    ok: true,
    version: '2.0.0',
    d1_bound: Boolean(env.DB),
    ipaymu_configured: Boolean(env.IPAYMU_VA && env.IPAYMU_API_KEY)
  }), { headers: { 'Content-Type': 'application/json' } });
}
