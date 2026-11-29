-- Jalankan di phpMyAdmin (tab SQL) pada database yang SUDAH ada.
-- Pilih SALAH SATU sesuai kondisi tabelmu.
USE diary_app;

-- KONDISI 1: tabel sudah punya kolom is_favorite (dari update favorit sebelumnya)
ALTER TABLE diaries
  CHANGE is_favorite liked TINYINT(1) NOT NULL DEFAULT 0;

-- KONDISI 2: tabel belum punya kolom is_favorite maupun liked
-- (hapus tanda -- di bawah ini, dan beri -- pada ALTER di atas)
-- ALTER TABLE diaries
--   ADD COLUMN liked TINYINT(1) NOT NULL DEFAULT 0;
