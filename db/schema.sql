-- Schema D1 SQLite: Pijat Relaks SaaS v2.0 (Multi-Owner)
CREATE TABLE IF NOT EXISTS app_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  app_name TEXT NOT NULL DEFAULT 'Pijat Relaks SaaS',
  app_address TEXT NOT NULL DEFAULT 'Jl. Patanangan No 2, Gulai Bancah, Bukittinggi',
  wa_support TEXT NOT NULL DEFAULT '6282388518800',
  hero_title TEXT NOT NULL DEFAULT 'Kelola Bisnis Pijat & Terapi Lebih Rapi, Untung Maksimal',
  hero_subtitle TEXT NOT NULL DEFAULT 'Platform SaaS multi-owner dengan booking DP 50% iPaymu, kontrol jarak terapis, fee & bonus otomatis, serta cetak struk termal.',
  theme_key TEXT NOT NULL DEFAULT 'wa_green',
  copyright_text TEXT NOT NULL DEFAULT '© 2026 Pijat Relaks SaaS. Seluruh hak cipta dilindungi.',
  faq_json TEXT,
  snk_text TEXT,
  disclaimer_text TEXT,
  help_text TEXT,
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS plans (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  duration_days INTEGER NOT NULL,
  max_therapists INTEGER NOT NULL,
  features TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1,
  is_dummy INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS businesses (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL,
  plan_id TEXT,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  logo_url TEXT DEFAULT '',
  address TEXT NOT NULL,
  wa_help TEXT NOT NULL,
  hero_title TEXT NOT NULL,
  hero_subtitle TEXT NOT NULL,
  theme_key TEXT NOT NULL DEFAULT 'wa_green',
  wait_minutes INTEGER NOT NULL DEFAULT 120,
  max_distance_km REAL NOT NULL DEFAULT 3.0,
  therapist_fee_pct REAL NOT NULL DEFAULT 60.0,
  therapist_bonus_tiers TEXT DEFAULT '[{"target":50,"bonus":225000},{"target":100,"bonus":600000},{"target":200,"bonus":1500000}]',
  affiliate_fee_pct REAL NOT NULL DEFAULT 5.0,
  affiliate_bonus_tiers TEXT DEFAULT '[{"target":20,"bonus":100000},{"target":50,"bonus":300000}]',
  business_rules TEXT DEFAULT 'DP 50% wajib dibayar sebelum batas waktu tunggu berakhir. Pembatalan di bawah 1 jam tidak mengembalikan DP.',
  sub_status TEXT NOT NULL DEFAULT 'trial',
  sub_expires_at TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  is_dummy INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  business_id TEXT,
  role TEXT NOT NULL CHECK (role IN ('superadmin', 'owner', 'terapis', 'pelanggan')),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  wa TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  address TEXT,
  lat REAL,
  lng REAL,
  ref_code TEXT UNIQUE,
  referred_by TEXT,
  wallet_balance INTEGER NOT NULL DEFAULT 0,
  trx_month INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT DEFAULT (datetime('now')),
  is_dummy INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  business_id TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  price_60 INTEGER NOT NULL DEFAULT 150000,
  price_90 INTEGER NOT NULL DEFAULT 220000,
  price_120 INTEGER NOT NULL DEFAULT 245000,
  is_active INTEGER NOT NULL DEFAULT 1,
  is_dummy INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS therapist_schedules (
  id TEXT PRIMARY KEY,
  therapist_id TEXT NOT NULL,
  schedule_date TEXT NOT NULL,
  time_slot TEXT NOT NULL,
  is_booked INTEGER NOT NULL DEFAULT 0,
  is_dummy INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  business_id TEXT NOT NULL,
  customer_id TEXT NOT NULL,
  therapist_id TEXT NOT NULL,
  service_id TEXT NOT NULL,
  booking_date TEXT NOT NULL,
  booking_time TEXT NOT NULL,
  duration_min INTEGER NOT NULL,
  total_price INTEGER NOT NULL,
  dp_amount INTEGER NOT NULL,
  remaining_amount INTEGER NOT NULL,
  notes TEXT,
  distance_km REAL,
  ref_code TEXT,
  affiliate_commission INTEGER NOT NULL DEFAULT 0,
  therapist_commission INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL CHECK (status IN ('menunggu_dp', 'dp_dibayar', 'proses', 'selesai', 'batal')),
  expires_at TEXT,
  ipaymu_trx_id TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  is_dummy INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS finance_logs (
  id TEXT PRIMARY KEY,
  business_id TEXT,
  user_id TEXT,
  type TEXT NOT NULL CHECK (type IN ('dp_in', 'settlement_in', 'therapist_fee', 'therapist_bonus', 'affiliate_fee', 'affiliate_bonus', 'subscription_in', 'payout_ipaymu')),
  amount INTEGER NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'success',
  created_at TEXT DEFAULT (datetime('now')),
  is_dummy INTEGER NOT NULL DEFAULT 0
);
