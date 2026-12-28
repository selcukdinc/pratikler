-- Yeni üniteler açılır: Kimya'da 18, Tıp Elektroniği'nde 5. üniteye kadar bütün sorular görünür
UPDATE settings SET value = '18' WHERE key = 'kimya:current_week';
UPDATE settings SET value = '5' WHERE key = 'tip-elektronigi:current_week';
