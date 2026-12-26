-- FPGA'nın 7, 8, 10 ve 11. haftaları açılır. Yönetici sınırı elle değiştirdiyse
-- (eski son hafta değilse) dokunulmaz.
UPDATE settings SET value = '11' WHERE key = 'fpga:current_week' AND value = '6';
