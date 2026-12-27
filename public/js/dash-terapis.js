const s = requireRole('terapis');
if (s) render();
function render() {
  const db = getDB();
  const me = db.users.find(u => u.id === s.userId);
  const myOrders = db.bookings.filter(b => b.therapistId === me.id);
  const bonus = calcBonus(me.trxMonth || 0);
  document.getElementById('appRoot').innerHTML = `
    <div class="grid grid-3" style="margin-bottom:18px;">
      <div class="stat"><span>Komisi & Wallet</span><strong>${rp(me.wallet)}</strong></div>
      <div class="stat"><span>Transaksi Bulan Ini</span><strong>${me.trxMonth || 0} / 200 trx</strong></div>
      <div class="stat"><span>Bonus Target</span><strong>${rp(bonus)}</strong></div>
    </div>
    <div class="card" style="margin-bottom:18px;">
      <h3>Profil & Slot Kosong Hari Ini</h3>
      <p style="font-size:13.5px;color:var(--muted);margin-top:6px;">Nama: <b>${me.name}</b> · Area: <b>${me.address}</b> · Slot kosong: <b>${(me.slots||[]).join(', ')}</b></p>
    </div>
    <div class="card">
      <h3>Riwayat Kerja & Proses Order</h3>
      <div class="table-wrap"><table><thead><tr><th>Order</th><th>Pelanggan</th><th>Jadwal</th><th>Status</th><th>Aksi</th></tr></thead>
      <tbody>${myOrders.map(o=>`<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.date} ${o.time}</td><td><span class="badge">${o.status}</span></td>
      <td><a class="btn btn-sm btn-outline" href="/print-thermal.html?id=${o.id}" target="_blank">Print</a></td></tr>`).join('')}</tbody></table></div>
    </div>`;
}
