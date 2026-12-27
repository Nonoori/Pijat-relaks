const THEMES = [
  { key: 'wa_green', label: 'Hijau WhatsApp' },
  { key: 'ocean_blue', label: 'Ocean Blue' },
  { key: 'emerald_gold', label: 'Emerald Gold' },
  { key: 'plum_spa', label: 'Plum Spa' }
];

const DEFAULT_STORE = {
  app: {
    name: 'Pijat Relaks SaaS',
    address: 'Jl. Patanangan No 2, Gulai Bancah, Bukittinggi',
    waSupport: '6282388518800',
    heroTitle: 'Kelola Bisnis Pijat & Terapi Lebih Rapi, Untung Maksimal',
    heroSubtitle: 'Platform SaaS multi-owner: punya LP bisnis sendiri, booking DP 50% iPaymu, kontrol radius terapis, fee & bonus otomatis, serta cetak struk termal.',
    theme: 'wa_green',
    copyright: '© 2026 Pijat Relaks SaaS. Seluruh hak cipta dilindungi.'
  },
  plans: [
    { id: 'PLN-FREE', name: 'Starter Trial', price: 0, days: 14, maxTherapist: 3, features: 'LP bisnis sendiri, max 3 terapis, DP 50% iPaymu, struk termal' },
    { id: 'PLN-PRO', name: 'Pro Bisnis', price: 149000, days: 30, maxTherapist: 15, features: '4 tema pilihan, radius kustom, fee & bonus terapis, affiliate 5%' },
    { id: 'PLN-BIZ', name: 'Enterprise', price: 349000, days: 30, maxTherapist: 50, features: 'Multi-cabang, cashflow lengkap, payout iPaymu, support prioritas' }
  ],
  businesses: [
    { id: 'BIZ-01', ownerId: 'USR-OWN1', slug: 'pijat-relaks-bkt', name: 'Pijat Relaks Bukittinggi', logoUrl: '', address: 'Jl. Patanangan No 2, Gulai Bancah, Bukittinggi', waHelp: '6282388518800', heroTitle: 'Pijat Panggilan & Klinik Bukittinggi', heroSubtitle: 'Radius 3 km. Tarif: 60m Rp150.000 · 90m Rp220.000 · 120m Rp245.000', theme: 'wa_green', waitMinutes: 120, maxDistanceKm: 3, therapistFeePct: 60, affiliateFeePct: 5, rules: 'DP 50% wajib dibayar dalam 120 menit.' },
    { id: 'BIZ-02', ownerId: 'USR-OWN2', slug: 'segar-bugar-pdg', name: 'Segar Bugar Spa Padang', logoUrl: '', address: 'Jl. Ahmad Yani No 14, Padang', waHelp: '6281277008899', heroTitle: 'Terapi Kebugaran & Refleksi Padang', heroSubtitle: 'Booking cepat dengan DP 50% aman via iPaymu.', theme: 'emerald_gold', waitMinutes: 90, maxDistanceKm: 5, therapistFeePct: 55, affiliateFeePct: 5, rules: 'DP 50% wajib dibayar dalam 90 menit.' }
  ],
  users: [
    { id: 'USR-ADM1', bizId: null, role: 'superadmin', name: 'Admin Aplikasi', email: 'admin@pijatrelaks.id', wa: '6282388518800', pass: 'demo123', address: 'Bukittinggi', refCode: 'ADMAPP', wallet: 4500000, trxMonth: 0 },
    { id: 'USR-OWN1', bizId: 'BIZ-01', role: 'owner', name: 'Owner Pijat Relaks', email: 'owner@pijatrelaks.id', wa: '6282388518800', pass: 'demo123', address: 'Gulai Bancah', refCode: 'OWNBKT', wallet: 8250000, trxMonth: 0 },
    { id: 'USR-OWN2', bizId: 'BIZ-02', role: 'owner', name: 'Owner Segar Bugar', email: 'owner2@pijatrelaks.id', wa: '6281277008899', pass: 'demo123', address: 'Padang', refCode: 'OWNPDG', wallet: 6100000, trxMonth: 0 },
    { id: 'USR-TRP1', bizId: 'BIZ-01', role: 'terapis', name: 'Budi Santoso', email: 'budi@pijatrelaks.id', wa: '628123456001', pass: 'demo123', address: 'Guguk Panjang', lat: -0.3042, lng: 100.3692, refCode: 'BUDI5', wallet: 1450000, trxMonth: 58, slots: ['09:00','11:00','14:00','16:00','19:00'] },
    { id: 'USR-TRP2', bizId: 'BIZ-01', role: 'terapis', name: 'Siti Rahma', email: 'siti@pijatrelaks.id', wa: '628123456002', pass: 'demo123', address: 'Mandiangin', lat: -0.2895, lng: 100.3761, refCode: 'SITI5', wallet: 2980000, trxMonth: 104, slots: ['10:00','13:00','15:00','18:00','20:00'] },
    { id: 'USR-CST1', bizId: 'BIZ-01', role: 'pelanggan', name: 'Rina Melati', email: 'rina@gmail.com', wa: '6285263001122', pass: 'demo123', address: 'Gulai Bancah', lat: -0.2981, lng: 100.3720, refCode: 'RINA5', wallet: 110000, trxMonth: 0 }
  ],
  services: [
    { id: 'SRV-01', bizId: 'BIZ-01', name: 'Pijat Relaksasi', p60: 150000, p90: 220000, p120: 245000 },
    { id: 'SRV-02', bizId: 'BIZ-01', name: 'Pijat Tradisional', p60: 150000, p90: 220000, p120: 245000 },
    { id: 'SRV-03', bizId: 'BIZ-01', name: 'Pijat & Refleksi', p60: 150000, p90: 220000, p120: 245000 },
    { id: 'SRV-04', bizId: 'BIZ-02', name: 'Full Body Massage', p60: 160000, p90: 230000, p120: 270000 }
  ],
  bookings: [
    { id: 'BK-101', bizId: 'BIZ-01', customerId: 'USR-CST1', customer: 'Rina Melati', therapistId: 'USR-TRP1', therapist: 'Budi Santoso', service: 'Pijat Tradisional', date: '2026-12-27', time: '14:00', duration: 90, total: 220000, dp: 110000, distKm: 0.9, notes: 'Fokus bahu', refCode: 'RINA5', affFee: 11000, status: 'menunggu_dp' },
    { id: 'BK-102', bizId: 'BIZ-01', customerId: 'USR-CST1', customer: 'Rina Melati', therapistId: 'USR-TRP2', therapist: 'Siti Rahma', service: 'Pijat Relaksasi', date: '2026-12-26', time: '19:00', duration: 60, total: 150000, dp: 75000, distKm: 1.1, notes: 'Minyak hangat', refCode: 'RINA5', affFee: 7500, status: 'selesai' }
  ]
};

function getDB() {
  return JSON.parse(localStorage.getItem('pr_v2_db')) || JSON.parse(JSON.stringify(DEFAULT_STORE));
}
function saveDB(db) { localStorage.setItem('pr_v2_db', JSON.stringify(db)); }
function getSession() { return JSON.parse(localStorage.getItem('pr_v2_session') || 'null'); }
function setSession(s) { localStorage.setItem('pr_v2_session', JSON.stringify(s)); }
function clearSession() { localStorage.removeItem('pr_v2_session'); }
function rp(n) { return 'Rp' + Number(n || 0).toLocaleString('id-ID'); }
function applyTheme(t) { document.body.dataset.theme = t || 'wa_green'; }
function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2600);
}
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return +(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(2);
}
function calcBonus(trx) {
  if (trx >= 200) return 1500000;
  if (trx >= 100) return 600000;
  if (trx >= 50) return 225000;
  return 0;
}
function requireRole(allowedRole) {
  const s = getSession();
  if (!s || s.role !== allowedRole) {
    window.location.href = '/login.html';
    return null;
  }
  return s;
}
function logout() {
  clearSession();
  window.location.href = '/login.html';
}
