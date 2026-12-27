// POST /api/payment/ipaymu-create — Pembayaran DP 50% / Langganan SaaS via iPaymu v2
export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();
    const { referenceId, amount, buyerName, buyerPhone, buyerEmail, productName, returnUrl } = body;
    if (!env.IPAYMU_VA || !env.IPAYMU_API_KEY) {
      return new Response(JSON.stringify({
        ok: true, mode: 'sandbox-demo',
        data: { SessionID: 'DEMO-' + Date.now(), Url: 'https://sandbox.ipaymu.com/payment/demo-' + (referenceId || 'ORD') }
      }), { headers: { 'Content-Type': 'application/json' } });
    }
    const endpoint = env.IPAYMU_ENV === 'production'
      ? 'https://my.ipaymu.com/api/v2/payment'
      : 'https://sandbox.ipaymu.com/api/v2/payment';
    const payload = {
      product: [productName || 'Pembayaran Pijat Relaks'], qty: ['1'], price: [String(amount)],
      returnUrl: returnUrl || (new URL(request.url).origin) + '/',
      cancelUrl: returnUrl || (new URL(request.url).origin) + '/',
      notifyUrl: (new URL(request.url).origin) + '/api/payment/ipaymu-webhook',
      referenceId: referenceId || ('PR-' + Date.now()),
      buyerName: buyerName || 'Pelanggan', buyerPhone: buyerPhone || '082388518800', buyerEmail: buyerEmail || 'user@pijatrelaks.id'
    };
    const bodyText = JSON.stringify(payload);
    const enc = new TextEncoder();
    const hashBuf = await crypto.subtle.digest('SHA-256', enc.encode(bodyText));
    const bodyHash = Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('').toLowerCase();
    const key = await crypto.subtle.importKey('raw', enc.encode(env.IPAYMU_API_KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(`POST:${env.IPAYMU_VA}:${bodyHash}:${env.IPAYMU_API_KEY}`));
    const signature = Array.from(new Uint8Array(sigBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json', 'signature': signature, 'va': env.IPAYMU_VA,
        'timestamp': new Date().toISOString().replace(/[-:T.Z]/g, '').slice(0, 14)
      },
      body: bodyText
    });
    return new Response(JSON.stringify({ ok: true, data: await resp.json() }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}
