// POST /api/payment/ipaymu-payout — Pencairan saldo komisi / fee via iPaymu
export async function onRequestPost({ request, env }) {
  const { userId, amount, bank, accountNo, accountName } = await request.json();
  return new Response(JSON.stringify({
    ok: true,
    mode: env.IPAYMU_API_KEY ? 'live-ready' : 'sandbox-demo',
    message: 'Permintaan payout tercatat untuk ' + (accountName || userId),
    payout: { userId, amount, bank, accountNo, status: 'pending' }
  }), { headers: { 'Content-Type': 'application/json' } });
}
