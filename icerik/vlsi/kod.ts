// Verilog kodunu metne kod bloğu olarak koyar (ders ve soru). Metinlerde ~ ters tırnak
// yerine geçtiği için koddaki DEĞİL işleci ¬ olur; md() ve sorular:sql geri çevirir.
export const kod = (v: string) => `\n\n~~~\n${v.trim().replace(/~/g, "¬")}\n~~~\n\n`;
