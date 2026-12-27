const s = requireRole('owner');
if (s) render();
function render() {
  const db = getDB();
  const biz = db.businesses.find(b => b.id === s.bizId) || db.businesses[0];
  applyTheme(biz.theme);
  const myTrps = db.users.filter(u => u.bizId === biz.id && u.role === 'terapis');
  const myOrders = db.bookings.filter(b => b.bizId === biz.id);
  const omzet = myOrders.reduce((a, b) => a + b.total, 0);
  document.getElementById('appRoot').innerHTML = `
    <div class="grid grid-4" style="margin-bottom:18px;">
      <div class="stat"><span>Omzet Bisnis</span><strong>${rp(omzet)}</strong></div>
      <div class="stat"><span>Terapis Aktif</span><strong>${myTrps.length}</strong></div>
      <div class="stat"><span>Radius Layanan</span><strong>${biz.maxDistanceKm} km</strong></div>
      <div class="stat"><span>Fee Terapis / Aff</span><strong>${biz.therapistFeePct}% / ${biz.affiliateFeePct}%</strong></div>
    </div>
    <div class="card" style="margin-bottom:18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <h3>Pengaturan Bisnis, Aturan, Fee & Tema</h3>
        <a class="btn btn-sm btn-outline" href="/toko.html?slug=${biz.slug}" target="_blank">Lihat LP Bisnis Saya</a>
      </div>
      <div class="grid grid-2">
        <div class="field"><label>Nama Bisnis</label><input id="bName" class="input" value="${biz.name}"></div>
        <div class="field"><label>WA Help</label><input id="bWa" class="input" value="${biz.waHelp}"></div>
        <div class="field"><label>Masa Tunggu (Menit)</label><input id="bWait" type="number" class="input" value="${biz.waitMinutes}"></div>
        <div class="field"><label>Area Jangkauan (km)</label><input id="bDist" type="number" step="0.5" class="input" value="${biz.maxDistanceKm}"></div>
        <div class="field"><label>Fee Terapis (%)</label><input id="bFee" type="number" class="input" value="${biz.therapistFeePct}"></div>
        <div class="field"><label>Fee Affiliate (%)</label><input id="bAff" type="number" class="input" value="${biz.affiliateFeePct}"></div>
        <div class="field"><label>Tema LP Bisnis</label><select id="bTheme">${THEMES.map(t=>`<option value="${t.key}" ${biz.theme===t.key?'selected':''}>${t.label}</option>`).join('')}</select></div>
        <div class="field"><label>Alamat Bisnis</label><input id="bAddr" class="input" value="${biz.address}"></div>
      </div>
      <button class="btn btn-primary" onclick="saveBiz()">Simpan Bisnis</button>
    </div>
    <div class="card">
      <h3>Riwayat Order & Cetak Struk Termal</h3>
      <div class="table-wrap"><table><thead><tr><th>Order</th><th>Pelanggan</th><th>Terapis</th><th>Total / DP</th><th>Status</th><th>Struk</th></tr></thead>
      <tbody>${myOrders.map(o=>`<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.therapist}</td><td>${rp(o.total)}<br><small>DP: ${rp(o.dp)}</small></td><td><span class="badge">${o.status}</span></td><td><a class="btn btn-sm btn-dark" href="/print-thermal.html?id=${o.id}" target="_blank">Print Termal</a></td></tr>`).join('')}</tbody></table></div>
    </div>`;
}
function saveBiz() {
  const db = getDB();
  const biz = db.businesses.find(b => b.id === s.bizId) || db.businesses[0];
  biz.name = document.getElementById('bName').value;
  biz.waHelp = document.getElementById('bWa').value;
  biz.waitMinutes = Number(document.getElementById('bWait').value || 120);
  biz.maxDistanceKm = Number(document.getElementById('bDist').value || 3);
  biz.therapistFeePct = Number(document.getElementById('bFee').value || 60);
  biz.affiliateFeePct = Number(document.getElementById('bAff').value || 5);
  biz.theme = document.getElementById('bTheme').value;
  biz.address = document.getElementById('bAddr').value;
  saveDB(db); render(); toast('Pengaturan bisnis disimpan!');
}
