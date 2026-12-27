# Pijat Relaks SaaS v2.0 — Multi-Owner, Privat & iPaymu

Arsitektur Multi-Owner (Multi-Tenant) siap upload ke GitHub dan deploy ke **Cloudflare Pages + Cloudflare D1 (SQLite)** dengan integrasi pembayaran & payout **iPaymu.com**.

## Pemisahan Halaman (Privasi Penuh)
- `/` (`public/index.html`) — **LP Admin**: Jualan langganan SaaS ke calon Owner.
- `/toko.html?slug=pijat-relaks-bkt` — **LP Bisnis Owner**: Jualan layanan pijat ke Pelanggan sesuai `slug` bisnis.
- `/login.html` — **Gerbang Login & Daftar Privat**: Autentikasi Email/WA + Password terpisah per role.
- `/app/admin.html` — Dashboard Privat Admin Aplikasi (`superadmin`).
- `/app/owner.html` — Dashboard Privat Owner Bisnis (`owner`).
- `/app/terapis.html` — Dashboard Privat Terapis (`terapis`).
- `/app/pelanggan.html` — Dashboard Privat Pelanggan (`pelanggan`).
- `/print-thermal.html?id=BK-101` — Cetak struk termal **58mm / 80mm** dengan header & logo bisnis Owner terkait.
- `/pages/` — Halaman legal (`faq.html`, `snk.html`, `disclaimer.html`, `bantuan.html`).

## Deploy Singkat ke Cloudflare Pages
1. Upload isi folder ini ke repository GitHub Anda (pastikan `public/`, `db/`, `functions/`, `wrangler.toml` berada di root repo).
2. Di Cloudflare Pages: **Build output directory** = `public` (Build command dikosongkan).
3. Buat database D1 (`pijat-relaks-db`), bind ke variabel `DB`.
4. Jalankan `db/schema.sql`, lalu `db/seed_dummy.sql` untuk data contoh (2 Owner berbeda).
5. Tambahkan Environment Variables: `IPAYMU_VA`, `IPAYMU_API_KEY`, `IPAYMU_ENV` (`sandbox`/`production`), `SESSION_SECRET`.
6. Sebelum go-live produksi, jalankan `db/clean_dummy.sql` untuk menghapus data contoh (`is_dummy = 1`).
