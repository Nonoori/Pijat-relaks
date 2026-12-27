-- Seed Data Contoh Multi-Owner (is_dummy = 1)
INSERT OR IGNORE INTO app_settings (id, app_name, app_address, wa_support, hero_title, hero_subtitle, theme_key)
VALUES (1, 'Pijat Relaks SaaS', 'Jl. Patanangan No 2, Gulai Bancah, Bukittinggi', '6282388518800',
        'Kelola Bisnis Pijat & Terapi Lebih Rapi, Untung Maksimal',
        'Platform SaaS multi-owner dengan LP bisnis sendiri, booking DP 50% iPaymu, radius jangkauan terapis, fee & bonus otomatis, serta cetak struk termal.',
        'wa_green');

INSERT OR IGNORE INTO plans (id, name, price, duration_days, max_therapists, features, is_active, is_dummy) VALUES
('PLN-FREE', 'Starter Trial', 0, 14, 3, 'LP bisnis sendiri, max 3 terapis, DP 50% iPaymu, struk termal', 1, 1),
('PLN-PRO', 'Pro Bisnis', 149000, 30, 15, '4 tema premium, radius kustom, fee & bonus otomatis, affiliate 5%', 1, 1),
('PLN-BIZ', 'Enterprise', 349000, 30, 50, 'Multi-cabang, laporan cashflow lengkap, payout iPaymu, support prioritas', 1, 1);

INSERT OR IGNORE INTO businesses (id, owner_id, plan_id, slug, name, logo_url, address, wa_help, hero_title, hero_subtitle, theme_key, wait_minutes, max_distance_km, therapist_fee_pct, affiliate_fee_pct, sub_status, sub_expires_at, is_dummy) VALUES
('BIZ-01', 'USR-OWN1', 'PLN-PRO', 'pijat-relaks-bkt', 'Pijat Relaks Bukittinggi', '',
 'Jl. Patanangan No 2, Gulai Bancah, Bukittinggi', '6282388518800',
 'Pijat Panggilan & Klinik Profesional Bukittinggi',
 'Hadir ke lokasi Anda dalam radius 3 km. Tarif transparan: 60m 150k, 90m 220k, 120m 245k.',
 'wa_green', 120, 3.0, 60.0, 5.0, 'active', '2027-01-27', 1),
('BIZ-02', 'USR-OWN2', 'PLN-BIZ', 'segar-bugar-pdg', 'Segar Bugar Spa Padang', '',
 'Jl. Ahmad Yani No 14, Padang', '6281277008899',
 'Terapi Kebugaran & Refleksi Keluarga di Padang',
 'Booking cepat, terapis berpengalaman, DP 50% aman via iPaymu.',
 'emerald_gold', 90, 5.0, 55.0, 5.0, 'active', '2027-01-27', 1);

INSERT OR IGNORE INTO users (id, business_id, role, name, email, wa, password_hash, address, lat, lng, ref_code, wallet_balance, trx_month, is_dummy) VALUES
('USR-ADM1', NULL, 'superadmin', 'Admin Aplikasi', 'admin@pijatrelaks.id', '6282388518800', 'demo123', 'Bukittinggi', -0.2966, 100.3712, 'ADMAPP', 4500000, 0, 1),
('USR-OWN1', 'BIZ-01', 'owner', 'Owner Pijat Relaks', 'owner@pijatrelaks.id', '6282388518800', 'demo123', 'Gulai Bancah', -0.2966, 100.3712, 'OWNBKT', 8250000, 0, 1),
('USR-OWN2', 'BIZ-02', 'owner', 'Owner Segar Bugar', 'owner2@pijatrelaks.id', '6281277008899', 'demo123', 'Padang', -0.9471, 100.4172, 'OWNPDG', 6100000, 0, 1),
('USR-TRP1', 'BIZ-01', 'terapis', 'Budi Santoso', 'budi@pijatrelaks.id', '628123456001', 'demo123', 'Guguk Panjang', -0.3042, 100.3692, 'BUDI5', 1450000, 58, 1),
('USR-TRP2', 'BIZ-01', 'terapis', 'Siti Rahma', 'siti@pijatrelaks.id', '628123456002', 'demo123', 'Mandiangin', -0.2895, 100.3761, 'SITI5', 2980000, 104, 1),
('USR-CST1', 'BIZ-01', 'pelanggan', 'Rina Melati', 'rina@gmail.com', '6285263001122', 'demo123', 'Gulai Bancah', -0.2981, 100.3720, 'RINA5', 110000, 0, 1);

INSERT OR IGNORE INTO services (id, business_id, name, description, price_60, price_90, price_120, is_active, is_dummy) VALUES
('SRV-01', 'BIZ-01', 'Pijat Relaksasi', 'Mengurangi stres & pegal ringan.', 150000, 220000, 245000, 1, 1),
('SRV-02', 'BIZ-01', 'Pijat Tradisional', 'Urut menyeluruh melancarkan peredaran darah.', 150000, 220000, 245000, 1, 1),
('SRV-03', 'BIZ-01', 'Pijat & Refleksi', 'Kombinasi pijat badan & refleksi kaki.', 150000, 220000, 245000, 1, 1),
('SRV-04', 'BIZ-02', 'Full Body Massage', 'Terapi kebugaran standar keluarga.', 160000, 230000, 270000, 1, 1);
