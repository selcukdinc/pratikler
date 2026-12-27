-- VLSI: 4 yeni yaz sorusu (Mealy otomat, örtüşmeyen 1010, FSM testbench, fazladan işaretçi bitli FIFO)
-- scripts/sorular-sql.ts çıktısından yalnız yeni sorular alınarak oluşturuldu.

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-otomat-mealy-yaz', 'vlsi', 'vl-u6', 6, 'yaz', 'derived', 'Bir içecek otomatında içecek 15 TL''dir. Makine her saatte `j5` (5 TL) ya da `j10` (10 TL) jeton girişlerinden en çok birini alır (`j5` ve `j10` aynı anda 1 olmaz). Toplam 15 TL ya da üstüne ulaşılan saat çevriminde `ver` çıkışı hemen 1 olsun; toplam 20 TL olmuşsa `para_ustu` (5 TL iade) çıkışı da aynı anda 1 olsun ve makine bir sonraki saat kenarında başlangıç durumuna (0 TL) dönsün. Asenkron yüksek resetli bu **Mealy** makinesinin durum tablosunu çıkar ve Verilog kodunu (`otomat_mealy`) yaz.', '{}', '{}', 'Durumlar o ana kadar biriken parayı tutar: S0 (0 TL), S5 (5 TL), S10 (10 TL). Çıkışlar (`ver`, `para_ustu`) hem duruma hem o anki jeton girişine bağlı olduğu için makine **Mealy**''dir.

| Durum | j5=0, j10=0 (sonraki / ver, para_ustu) | j5=1, j10=0 (5 TL) | j5=0, j10=1 (10 TL) |
| --- | --- | --- | --- |
| S0 (0 TL) | S0 / 0, 0 | S5 / 0, 0 | S10 / 0, 0 |
| S5 (5 TL) | S5 / 0, 0 | S10 / 0, 0 | S0 / 1, 0 |
| S10 (10 TL) | S10 / 0, 0 | S0 / 1, 0 | S0 / 1, 1 |



```
module otomat_mealy (
    input      clk, rst, j5, j10,
    output reg ver, para_ustu
);
    localparam S0 = 2''d0, S5 = 2''d1, S10 = 2''d2;
    reg [1:0] durum, sonraki;

    always @(posedge clk or posedge rst)
        if (rst) durum <= S0;
        else     durum <= sonraki;

    always @(*) begin
        sonraki   = durum;
        ver       = 1''b0;
        para_ustu = 1''b0;
        case (durum)
            S0: begin
                if (j5)       sonraki = S5;
                else if (j10) sonraki = S10;
            end
            S5: begin
                if (j5)       sonraki = S10;
                else if (j10) begin
                    sonraki = S0;
                    ver     = 1''b1;
                end
            end
            S10: begin
                if (j5) begin
                    sonraki = S0;
                    ver     = 1''b1;
                end else if (j10) begin
                    sonraki   = S0;
                    ver       = 1''b1;
                    para_ustu = 1''b1;
                end
            end
            default: sonraki = S0;
        endcase
    end
endmodule
```



Kombinasyonel bloğun başındaki varsayılan atamalar (`sonraki = durum; ver = 1''b0; para_ustu = 1''b0;`) hem latch oluşumunu önler hem de yalnız çıkışın 1 olduğu geçişleri yazmayı sağlar.

Sınama: 5 + 5 + 5 TL → 3. jetonda `ver = 1, para_ustu = 0`; 10 + 10 TL → 2. jetonda `ver = 1, para_ustu = 1`; 5 + 10 TL → 2. jetonda `ver = 1, para_ustu = 0`.', 3, '6. ünite, Moore ve Mealy zamanlaması', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-fsm-tb-yaz', 'vlsi', 'vl-u6', 6, 'yaz', 'derived', 'Portları `module yakala011 (input clk, rst, x, output y);` olan, asenkron yüksek resetli ve `011` dizisini yakalayan Moore makinesi için kendini sınayan bir testbench (`yakala011_tb`) yaz. Periyodu 10 zaman birimi olan saat üret, başta reset uygulayıp bırak, giriş bitlerini düşen kenarda sürerek `x = 0, 1, 1, 0, 1, 1` dizisini ver ve her yükselen kenardan sonra `y` çıkışını beklenen `0, 0, 1, 0, 0, 1` değerleriyle karşılaştırıp hata sayacını yazdırarak benzetimi bitir.', '{}', '{}', '

```
module yakala011_tb;
    reg clk, rst, x;
    wire y;
    integer i, hata;
    reg [0:5] giris;
    reg [0:5] beklenen;

    yakala011 uut (.clk(clk), .rst(rst), .x(x), .y(y));

    always #5 clk = ~clk;

    initial begin
        clk      = 1''b0;
        rst      = 1''b1;
        x        = 1''b0;
        hata     = 0;
        giris    = 6''b011011;
        beklenen = 6''b001001;

        #12 rst = 1''b0;

        for (i = 0; i < 6; i = i + 1) begin
            @(negedge clk);
            x = giris[i];
            @(posedge clk);
            #1;
            if (y !== beklenen[i]) begin
                $display("HATA adim %0d: x=%b y=%b beklenen=%b", i, x, y, beklenen[i]);
                hata = hata + 1;
            end
        end

        if (hata == 0)
            $display("TUM TESTLER GECTI (0 hata)");
        else
            $display("%0d HATA", hata);
        $finish;
    end
endmodule
```



Dikkat edilecek noktalar:

- `clk` mutlaka 0 (ya da 1) ile başlatılır; başlatılmazsa `~clk` hep `x` kalır.
- Girişin düşen kenarda (`@(negedge clk)`) değiştirilmesi, yükselen kenarda kurulum/yarış sorununu önler.
- Karşılaştırmada `!==` kullanılması `y = x` durumunu da yakalar (`!=` ile `x` gözden kaçabilir).', 3, '6. ünite, Bir, iki ve üç always''li yazım', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-6-1010-ortusmeyen-yaz', 'vlsi', 'vl-u6', 6, 'yaz', 'derived', 'Seri `x` girişinde **1010** dizisini **örtüşmeyen** biçimde yakalayan Moore makinesinin (`yakala1010_no`) durum tablosunu çıkar ve senkron yüksek resetli Verilog kodunu yaz. Bir 1010 yakalandıktan sonra eski bitler yeni aramada kullanılmaz; örneğin `x = 1 0 1 0 1 0` girişinde `y` yalnız 4. bitten sonra 1 olur.', '{}', '{}', 'Dört bitlik dizi için Moore makinesi 5 durum ister: S0 (boş), S1 (1), S2 (10), S3 (101), S4 (1010 bulundu, `y = 1`). Örtüşmeyen kural gereği S4''ten çıkan oklar S0''dan çıkanlarla aynıdır.

| Durum | Elde olan | x = 0 | x = 1 | y |
| --- | --- | --- | --- | --- |
| S0 | (boş) | S0 | S1 | 0 |
| S1 | 1 | S2 | S1 | 0 |
| S2 | 10 | S0 | S3 | 0 |
| S3 | 101 | S4 | S1 | 0 |
| S4 | 1010 | S0 | S1 | 1 |



```
module yakala1010_no (
    input  clk, rst, x,
    output y
);
    localparam S0 = 3''d0, S1 = 3''d1, S2 = 3''d2, S3 = 3''d3, S4 = 3''d4;
    reg [2:0] durum, sonraki;

    always @(posedge clk)
        if (rst) durum <= S0;
        else     durum <= sonraki;

    always @(*)
        case (durum)
            S0:      sonraki = x ? S1 : S0;
            S1:      sonraki = x ? S1 : S2;
            S2:      sonraki = x ? S3 : S0;
            S3:      sonraki = x ? S1 : S4;
            S4:      sonraki = x ? S1 : S0;
            default: sonraki = S0;
        endcase

    assign y = (durum == S4);
endmodule
```



Beş durum için 3 bit gerekir; kullanılmayan 5, 6, 7 kodları için `default: sonraki = S0;` yazılmazsa latch oluşur.

Sınama: `x = 1 0 1 0 1 0 1 0 0 1` → `y = 0 0 0 1 0 0 0 1 0 0` (6. bitte 0 kalır; örtüşen olsaydı S4''te x=1 iken S3''e gidip 6. bitte de 1 verirdi).', 3, '6. ünite, Dizi yakalayıcılar', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

INSERT INTO questions (id, practice_id, topic_id, week, type, source, prompt, payload, answer, explanation, difficulty, source_ref, active)
VALUES ('vl-7-fifo-fazla-bit-yaz', 'vlsi', 'vl-u7', 7, 'yaz', 'derived', '16 bit genişliğinde, 8 gözlü senkron bir FIFO (`fifo8_ptr`) yaz. Girişler `clk, rst, wr_en, rd_en, [15:0] din`; çıkışlar `[15:0] dout, full, empty, [3:0] adet` olsun. Ayrı eleman sayacı tutmadan dolu ve boş bayraklarını **fazladan bir işaretçi biti** ile üret; `adet` çıkışını işaretçi farkından hesapla. Senkron yüksek reset kullan.', '{}', '{}', '

```
module fifo8_ptr (
    input             clk, rst, wr_en, rd_en,
    input      [15:0] din,
    output reg [15:0] dout,
    output            full, empty,
    output     [3:0]  adet
);
    reg [15:0] bellek [0:7];
    reg [3:0]  wptr, rptr;                  // 3 adres biti + 1 tur biti

    assign empty = (wptr == rptr);
    assign full  = (wptr[2:0] == rptr[2:0]) && (wptr[3] != rptr[3]);
    assign adet  = wptr - rptr;

    wire yaz = wr_en && !full;
    wire oku = rd_en && !empty;

    always @(posedge clk)
        if (rst) begin
            wptr <= 4''d0;
            rptr <= 4''d0;
            dout <= 16''d0;
        end else begin
            if (yaz) begin
                bellek[wptr[2:0]] <= din;
                wptr <= wptr + 4''d1;
            end
            if (oku) begin
                dout <= bellek[rptr[2:0]];
                rptr <= rptr + 4''d1;
            end
        end
endmodule
```



Önemli noktalar:

- 8 göz için 3 adres biti gerekir; fazladan tur bitiyle `wptr` ve `rptr` 4 bittir, bellek yalnız alt 3 bitle (`[2:0]`) adreslenir.
- Alt 3 bit eşitken üst bitler aynıysa **boş**, farklıysa **dolu**dur.
- `wptr - rptr` 4 bitlik modüler çıkarma olduğu için işaretçiler başa döndüğünde de 0–8 arası doğru eleman sayısını verir.
- İki `if` ayrı yazmaçları (`wptr` ve `rptr`) güncellediği için aynı kenarda yazma ve okuma birbirini bozmaz.', 3, '7. ünite, Dolu ve boş bayrakları', 1)
  ON CONFLICT(id) DO UPDATE SET topic_id = excluded.topic_id, week = excluded.week, type = excluded.type,
    source = excluded.source, prompt = excluded.prompt, payload = excluded.payload, answer = excluded.answer,
    explanation = excluded.explanation, difficulty = excluded.difficulty, source_ref = excluded.source_ref, active = 1
  WHERE questions.updated_at IS NULL;

UPDATE questions SET kavram = 'u6-zaman', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-otomat-mealy-yaz';
UPDATE questions SET kavram = 'u6-yazim', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-fsm-tb-yaz';
UPDATE questions SET kavram = 'u6-dizi', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-6-1010-ortusmeyen-yaz';
UPDATE questions SET kavram = 'u7-bayrak', yedek = 0, etiketler = 'turetilmis,final' WHERE id = 'vl-7-fifo-fazla-bit-yaz';
