// 7-11. hafta sorularının ortak yardımcıları (IEEE ve tipler tipler.ts'te).
import { IEEE, type Soru } from "./tipler.ts";

// Testbench: bildirimler, eşzamanlı deyimler ve denetleyen process. onBirim, tb'den
// önce derlenen tasarım birimleridir.
export const tb = (bildirim: string, eszamanli: string, govde: string, degisken = "", onBirim = "") => ({
  calismali: `${IEEE}${onBirim}
library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;
entity tb is end tb;
architecture z of tb is
${bildirim}
begin
${eszamanli}
  process
${degisken}
  begin
${govde}
    wait;
  end process;
end z;`,
});

// Soruların ortak alanları; ref "Hafta N, <yer>" olur
export const ortak = (hafta: number) =>
  (id: string, konu: string, kavram: string, zorluk: 1 | 2 | 3, yer: string, kaynak: Soru["kaynak"] = "original") =>
    ({ id, konu, kavram, zorluk, hafta, kaynak, ref: `Hafta ${hafta}, ${yer}` });
