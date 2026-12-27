const s = requireRole('pelanggan');
if (s) render();
function render() {
  const db = getDB();
  const me = db.users.find(u => u.id === s.userId);
  const myOrders = db.bookings.filter(b => b.customerId === me.id);
  const affSum = myOrders.reduce((a, b) => a + (b.refCode === me.refCode ? b.affFee : 0), 0);
  document.getElementById('appRoot').innerHTML = `
    <div class="grid grid-3" style="margin-bottom:18px;">
      <div class="stat"><span>Profil Pelanggan</span><strong>${me.name}</strong></div>
      <div class="stat"><span>Kode Affiliate 5%</span><strong>${me.refCode}</strong></div>
      <div class="stat"><span>Fee Affiliate</span><strong>${rp(affSum)}</strong></div>
    </div>
    <div class="card">
      <h3>Riwayat Booking Saya</h3>
      <div class="table-wrap"><table><thead><tr><th>Order</th><th>Layanan</th><th>Terapis</th><th>Total / DP</th><th>Status</th><th>Struk</th></tr></thead>
      <tbody>${myOrders.map(o=>`<tr><td>${o.id}</td><td>${o.service}<br><small>${o.date} ${o.time}</small></td><td>${o.therapist}</td><td>${rp(o.total)}<br><small>DP: ${rp(o.dp)}</small></td><td><span class="badge">${o.status}</span></td>
      <td><a class="btn btn-sm btn-dark" href="/print-thermal.html?id=${o.id}" target="_blank">Print</a></td></tr>`).join('')}</tbody></table></div>
    </div>`;
}
