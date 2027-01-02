#!/usr/bin/env python3
"""
Telefon ekranlarını tek tip iPhone görünümüne getirir (2026-12-04, hesap sahibinin isteği: "üstten kayık").

Garaj ve Servis+ ekranları golden testlerden durum çubuğu olmadan geliyor, Stocky'ninkiler çubukla; yan yana
durunca üstleri kayık görünüyordu. Bu betik scripts/ekran-ham/ içindeki ham ekranlardan public/img/ altına:
  1. Durum çubuğu olmayan ekranlara üstte 88 px'lik bir bant ekler. Saat ve simgeler Stocky ekranının kendi
     durum çubuğundan maske olarak alınır, sayfa rengine göre koyu ya da açık boyanır. Fotoğrafla başlayan
     ekranlarda bant fotoğrafın üst renginde olur ve yumuşak geçişle fotoğrafa bağlanır.
  2. Boyu Stocky ekranlarıyla aynı (600 × 1304) tutmak için eklenen kadar satırı içerikten düz arka plan
     aralıklarından (kartlar arası boşluklar) eşit dağıtarak çıkarır; yetmezse kalanı oranı bozmadan
     küçülterek sığdırır. İçerik kesilmez, ezilmez.
  3. Tüm ekranlara (Stocky dahil) kamera adası, alt şeridi boş olanlara ana ekran çizgisi çizer.

Ham dosyalar: golden testlerden 600 × 1298 (durum çubuğu yok) ya da gerçek cihaz/simülatör çekiminden 600 × 1304
(durum çubuğu var; g-charging ve g-request 2026-12-04'te 360garaj-app tanıtım çekiminden, g10 ve g13). Shotday (sd-*,
2026-12-06) glp1-app golden altyapısıyla 393 × 854 pt, 600/393 piksel oranında, üstte 54 pt güvenli alanla çizildi;
üst bandı boş olduğu için yalnız saat ve simgeler eklenir. Bidpad (bp-*) ve Repmore (rm-*) 2026-12-22, Totday (td-*)
2027-01-02 aynı yolla.

Çalıştırma: python3 scripts/telefon-ekranlari.py   (Pillow gerekir; ham dosyalar değişmez, tekrar çalıştırılabilir)
"""
from pathlib import Path
from PIL import Image, ImageDraw

KOK = Path(__file__).resolve().parent
HAM = KOK / 'ekran-ham'
CIKIS = KOK.parent / 'public' / 'img'

W, H = 600, 1304          # Stocky ekranlarının ölçüsü (393 × 852 pt iPhone, 600 px genişlikte)
BANT = 88                 # durum çubuğu yüksekliği
ADA = (205, 18, 395, 74)  # kamera adası: 126 × 37 pt, üstten 11 pt
CIZGI_Y = H - 24          # ana ekran çizgisi: 134 × 5 pt, alttan 8 pt


def luma(c):
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def durum_maskesi():
    """Stocky ekranındaki saat + simgeler: beyaz zemin üstünde koyu mürekkep → alfa maskesi (satır 2..BANT)."""
    kaynak = Image.open(HAM / 'stocky-m-home.webp').convert('L')
    bant = kaynak.crop((0, 0, W, BANT))
    maske = bant.point(lambda v: 255 - v)
    # İlk iki satırda golden çekimin kenar çizgisi var; maskeye girmesin.
    ImageDraw.Draw(maske).rectangle((0, 0, W, 1), fill=0)
    return maske


def ust_renk(im, satir=4):
    px = im.crop((0, 0, im.width, satir)).resize((1, 1), Image.Resampling.BOX).getpixel((0, 0))
    return px[:3]


def duz_mu(im, satir=6, esik=10):
    """Üst satırlar tek renk mi (düz sayfa zemini) yoksa fotoğraf mı?"""
    bolge = im.crop((0, 0, im.width, satir)).convert('L')
    lo, hi = bolge.getextrema()
    return hi - lo <= esik


def ust_bant_bos(im):
    """Durum çubuğu yüksekliğindeki üst bantta saat/simge yok mu? Gerçek durum çubuğunda yazı zeminle tam zıt
    (0–255 aralık); boş bant düz ya da hafif desenli (Repmore rekor ekranının kırmızı ışınları ~15)."""
    lo, hi = im.crop((0, 0, W, 80)).convert('L').getextrema()
    return hi - lo <= 40


def duz_satirlar(im, y0, y1):
    """y0..y1 aralığında tamamı aynı renk olan satır dizileri: [(başlangıç, uzunluk), ...]."""
    gri = im.convert('L')
    diziler, bas = [], None
    for y in range(y0, y1):
        lo, hi = gri.crop((0, y, im.width, y + 1)).getextrema()
        duz = hi - lo <= 6
        if duz and bas is None:
            bas = y
        elif not duz and bas is not None:
            diziler.append([bas, y - bas]); bas = None
    if bas is not None:
        diziler.append([bas, y1 - bas])
    return diziler


def satir_cikar(im, adet):
    """Kartlar arası boşluklardan, en uzundan başlayarak birer birer en çok `adet` satır çıkarır
    (her boşlukta en az 8 satır kalır). Yetmezse çıkarabildiği kadarını çıkarır."""
    alt_sinir = im.height - 170  # alt gezinme çubuğuna dokunma
    diziler = duz_satirlar(im, 110, alt_sinir)
    cikar = {i: 0 for i in range(len(diziler))}
    for _ in range(adet):
        aday = max(range(len(diziler)), key=lambda i: diziler[i][1] - cikar[i], default=None)
        if aday is None or diziler[aday][1] - cikar[aday] <= 8:
            break
        cikar[aday] += 1
    silinecek = set()
    for i, (bas, uz) in enumerate(diziler):
        n = cikar[i]
        orta = bas + (uz - n) // 2
        silinecek.update(range(orta, orta + n))
    tut = [y for y in range(im.height) if y not in silinecek]
    yeni = Image.new('RGB', (im.width, len(tut)))
    # Ardışık satır bloklarını tek seferde yapıştır.
    hedef, i = 0, 0
    while i < len(tut):
        j = i
        while j + 1 < len(tut) and tut[j + 1] == tut[j] + 1:
            j += 1
        blok = im.crop((0, tut[i], im.width, tut[j] + 1))
        yeni.paste(blok, (0, hedef)); hedef += blok.height; i = j + 1
    return yeni


def oranli_sigdir(im, yukseklik):
    """Kalan fazlalık için içeriği oranını bozmadan küçültür; yanlardaki ince boşluğu kenar sütunlarını
    uzatarak doldurur (kenarlar sayfa zemini olduğundan görünmez)."""
    if im.height <= yukseklik:
        return im
    genislik = round(im.width * yukseklik / im.height)
    kucuk = im.resize((genislik, yukseklik), Image.Resampling.LANCZOS)
    sol = (W - genislik) // 2
    tuval = Image.new('RGB', (W, yukseklik))
    sag = W - genislik - sol
    if sol:
        tuval.paste(kucuk.crop((0, 0, 1, yukseklik)).resize((sol, yukseklik)), (0, 0))
    if sag:
        tuval.paste(kucuk.crop((genislik - 1, 0, genislik, yukseklik)).resize((sag, yukseklik)), (sol + genislik, 0))
    tuval.paste(kucuk, (sol, 0))
    return tuval


def durum_cubugu_ekle(im, maske):
    zemin = ust_renk(im)
    murekkep = (255, 255, 255) if luma(zemin) < 128 else (17, 17, 17)
    hedef = H - BANT
    govde = satir_cikar(im, im.height - hedef)
    if govde.height > hedef:
        print(f'  ({im.height - govde.height} satır boşluktan, kalan {govde.height - hedef} px oranlı küçültmeyle)')
        govde = oranli_sigdir(govde, hedef)
    tuval = Image.new('RGB', (W, H), zemin)
    tuval.paste(govde, (0, BANT))
    if not duz_mu(im):
        # Fotoğraflı üst: bantla fotoğraf arasında 28 px yumuşak geçiş.
        gecis = Image.new('RGB', (W, 28), zemin)
        alfa = Image.linear_gradient('L').resize((W, 28)).point(lambda v: 255 - v)
        tuval.paste(gecis, (0, BANT), alfa)
    tuval.paste(Image.new('RGB', (W, BANT), murekkep), (0, 0), maske)
    return tuval


def ada_ve_cizgi(im):
    olcek = 4
    katman = Image.new('L', (W * olcek, H * olcek), 0)
    d = ImageDraw.Draw(katman)
    x0, y0, x1, y1 = (v * olcek for v in ADA)
    d.rounded_rectangle((x0, y0, x1, y1), radius=(y1 - y0) // 2, fill=255)
    katman = katman.resize((W, H), Image.Resampling.LANCZOS)
    im.paste(Image.new('RGB', (W, H), (0, 0, 0)), (0, 0), katman)

    # Ana ekran çizgisi yalnız alt şerit boşsa: içeriğin ya da gezinme çubuğunun üstüne binmesin.
    serit = im.crop((0, H - 36, W, H))
    lo, hi = serit.convert('L').getextrema()
    if hi - lo > 12:
        return im
    alt = serit.resize((1, 1), Image.Resampling.BOX).getpixel((0, 0))
    renk = (255, 255, 255) if luma(alt) < 128 else (17, 17, 17)
    cizgi = Image.new('L', (W * olcek, H * olcek), 0)
    d = ImageDraw.Draw(cizgi)
    cx, cw, ch = W // 2, 204, 8
    d.rounded_rectangle(((cx - cw // 2) * olcek, CIZGI_Y * olcek, (cx + cw // 2) * olcek, (CIZGI_Y + ch) * olcek),
                        radius=ch * olcek // 2, fill=255)
    cizgi = cizgi.resize((W, H), Image.Resampling.LANCZOS)
    im.paste(Image.new('RGB', (W, H), renk), (0, 0), cizgi)
    return im


def main():
    maske = durum_maskesi()
    for yol in sorted(HAM.glob('*.webp')):
        im = Image.open(yol).convert('RGB')
        if im.size == (W, H):
            # 600 × 1304 ham: ya cihazın kendi durum çubuğuyla çekilmiş (Stocky, simülatör çekimleri) ya da güvenli alan
            # payıyla çizilmiş ama üstü boş (Shotday golden çekimleri). Boşsa yalnız saat ve simgeler basılır.
            sonuc = im.copy()
            if ust_bant_bos(im):
                zemin = ust_renk(im)
                murekkep = (255, 255, 255) if luma(zemin) < 128 else (17, 17, 17)
                sonuc.paste(Image.new('RGB', (W, BANT), murekkep), (0, 0), maske)
        else:
            sonuc = durum_cubugu_ekle(im, maske)
        sonuc = ada_ve_cizgi(sonuc)
        sonuc.save(CIKIS / yol.name, 'WEBP', quality=86, method=6)
        print(f'{yol.name}: {im.size} → {sonuc.size}')


if __name__ == '__main__':
    main()
