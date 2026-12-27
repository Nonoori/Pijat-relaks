const db = getDB();
applyTheme(db.app.theme);
document.getElementById('appName').textContent = db.app.name;
document.getElementById('heroTitle').textContent = db.app.heroTitle;
document.getElementById('heroSub').textContent = db.app.heroSubtitle;
document.getElementById('appCopyright').textContent = db.app.copyright;
document.getElementById('plansGrid').innerHTML = db.plans.map(p => `
  <div class="card">
    <span class="badge">${p.days} Hari</span>
    <h3 style="margin-top:10px;">${p.name}</h3>
    <strong style="font-size:24px;color:var(--deep);">${p.price === 0 ? 'Gratis' : rp(p.price)}</strong>
    <p style="font-size:13px;color:var(--muted);margin:8px 0 14px;">${p.features}</p>
    <a href="/login.html" class="btn btn-primary btn-sm">Pilih Plan</a>
  </div>`).join('');
