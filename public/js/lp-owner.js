const slug = new URLSearchParams(location.search).get('slug') || 'pijat-relaks-bkt';
const db = getDB();
const biz = db.businesses.find(x => x.slug === slug) || db.businesses[0];
applyTheme(biz.theme);
document.getElementById('bizName').textContent = biz.name;
document.getElementById('bizLogo').textContent = biz.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
document.getElementById('bizHero').textContent = biz.heroTitle;
document.getElementById('bizSub').textContent = biz.heroSubtitle;
document.getElementById('bizMeta').textContent = `Radius ≤ ${biz.maxDistanceKm} km · Masa tunggu ${biz.waitMinutes} menit · DP 50%`;
document.getElementById('bizAddr').textContent = `${biz.address} · WA: ${biz.waHelp}`;
const svcs = db.services.filter(s => s.bizId === biz.id);
document.getElementById('bizServices').innerHTML = svcs.map(s => `
  <div class="card"><h3>${s.name}</h3>
  <div style="font-size:13px;color:var(--muted);margin:10px 0;">60m: <b>${rp(s.p60)}</b><br>90m: <b>${rp(s.p90)}</b><br>120m: <b>${rp(s.p120)}</b></div>
  <a href="/login.html" class="btn btn-outline btn-sm">Booking (DP 50%)</a></div>`).join('');
