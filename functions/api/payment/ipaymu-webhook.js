export async function onRequestPost({ request, env }) {
  try {
    const form = await request.formData();
    const referenceId = form.get('reference_id') || '';
    const status = form.get('status') || '';
    const trxId = form.get('trx_id') || '';
    if (env.DB && status === 'berhasil' && referenceId) {
      await env.DB.prepare("UPDATE bookings SET status = 'dp_dibayar', ipaymu_trx_id = ? WHERE id = ?").bind(trxId, referenceId).run();
    }
    return new Response(JSON.stringify({ ok: true, referenceId, status }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}
