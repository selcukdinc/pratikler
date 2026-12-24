-- İş İngilizcesi 6-14. üniteleri ve Ayrık'ın 12. ünitesi açılır. Yönetici sınırı elle
-- değiştirdiyse (eski son ünite değilse) dokunulmaz.
UPDATE settings SET value = '14' WHERE key = 'is-ingilizcesi:current_week' AND value = '5';
UPDATE settings SET value = '12' WHERE key = 'ayrik:current_week' AND value = '11';
