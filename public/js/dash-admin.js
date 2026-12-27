const s = requireRole('superadmin');
if (s) render();
function render() {
  const db = getDB();
  applyTheme(db.app.theme);
  document.getElementById('appRoot').innerHTML = `
    <div class="grid grid-3" style="margin-bottom:18px;">
      <div class="stat"><span>Total Owner / Bisnis</span><strong>${db.businesses.length}</strong></div>
      <div class="stat"><span>Total Plan SaaS</span><strong>${db.plans.length}</strong></div>
      <div class="stat"><span>Total Pengguna</span><strong>${db.users.length}</strong></div>
    </div>
    <div class="card" style="margin-bottom:18px;">
      <h3 style="margin-bottom:12px;">Pengaturan Aplikasi & LP Admin</h3>
      <div class="grid grid-2">
        <div class="field"><label>Nama Aplikasi</label><input id="aName" class="input" value="${db.app.name}"></div>
        <div class="field"><label>WA Support</label><input id="aWa" class="input" value="${db.app.waSupport}"></div>
        <div class="field"><label>Alamat</label><input id="aAddr" class="input" value="${db.app.address}"></div>
        <div class="field"><label>Tema Global</label><select id="aTheme">${THEMES.map(t=>`<option value="${t.key}" ${db.app.theme===t.key?'selected':''}>${t.label}</option>`).join('')}</select></div>
      </div>
      <button class="btn btn-primary" onclick="saveAdm()">Simpan Pengaturan</button>
    </div>
    <div class="card">
      <h3>Daftar Multi-Owner Terdaftar</h3>
      <div class="table-wrap"><table><thead><tr><th>Bisnis</th><th>Slug LP Owner</th><th>Tema</th><th>Radius</th><th>Aksi</th></tr></thead>
      <tbody>${db.businesses.map(b=>`<tr><td><b>${b.name}</b></td><td><code>/toko.html?slug=${b.slug}</code></td><td>${b.theme}</td><td>${b.maxDistanceKm} km</td><td><a class="btn btn-sm btn-outline" href="/toko.html?slug=${b.slug}" target="_blank">Buka LP</a></td></tr>`).join('')}</tbody></table></div>
    </div>`;
}
function saveAdm() {
  const db = getDB();
  db.app.name = document.getElementById('aName').value;
  db.app.waSupport = document.getElementById('aWa').value;
  db.app.address = document.getElementById('aAddr').value;
  db.app.theme = document.getElementById('aTheme').value;
  saveDB(db); render(); toast('Pengaturan Admin disimpan!');
}
