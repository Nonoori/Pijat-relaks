export async function onRequestPost({ request, env }) {
  try {
    const b = await request.json();
    if (!env.DB) return new Response(JSON.stringify({ ok: true, mode: 'demo-local' }));
    const id = 'BK-' + Date.now();
    await env.DB.prepare("INSERT INTO bookings (id, business_id, customer_id, therapist_id, service_id, booking_date, booking_time, duration_min, total_price, dp_amount, remaining_amount, notes, distance_km, ref_code, status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,'menunggu_dp')")
      .bind(id, b.businessId, b.customerId, b.therapistId, b.serviceId, b.date, b.time, b.duration, b.total, b.dp, b.total - b.dp, b.notes || '', b.distKm || 0, b.refCode || '').run();
    return new Response(JSON.stringify({ ok: true, id }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: e.message }), { status: 500 });
  }
}
