-- Hapus data contoh sebelum publikasi produksi
DELETE FROM finance_logs WHERE is_dummy = 1;
DELETE FROM bookings WHERE is_dummy = 1;
DELETE FROM therapist_schedules WHERE is_dummy = 1;
DELETE FROM services WHERE is_dummy = 1;
DELETE FROM users WHERE is_dummy = 1 AND role != 'superadmin';
DELETE FROM businesses WHERE is_dummy = 1;
DELETE FROM plans WHERE is_dummy = 1;
