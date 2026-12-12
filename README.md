# Kaçkar Peak — Doğa Sporları Topluluğu

Kaçkar Peak topluluğunun resmi web sitesi. Vite + React ile geliştirilmiş statik bir landing page'dir.

## Yerelde Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın.

## Etkinlik Ekleme / Düzenleme

Etkinlikler `src/data/events.json` dosyasında tutulur. GitHub web arayüzünden düzenleyebilirsiniz:

1. GitHub'da `src/data/events.json` dosyasını açın.
2. Sağ üstteki kalem (Edit) ikonuna tıklayın.
3. JSON dizisine yeni bir kayıt ekleyin:

```json
{
  "id": "4",
  "title": "Trail Koşusu — Aydos Ormanı",
  "date": "2027-02-02",
  "time": "08:30",
  "location": "Aydos Ormanı Giriş",
  "activity_type": "run",
  "level": "challenging",
  "is_free": true,
  "price": 0,
  "coffee_type": "V60",
  "description": "Orman patikalarında 12 km trail koşusu."
}
```

4. "Commit changes" butonuna tıklayın. Vercel otomatik olarak yeni sürümü yayınlar.

**Not:** `date` alanı `YYYY-MM-DD` formatında olmalıdır. Yalnızca bugünden sonraki tarihli etkinlikler sitede gösterilir.

### Alanlar

| Alan | Zorunlu | Açıklama |
|------|---------|----------|
| `id` | Evet | Benzersiz tanımlayıcı |
| `title` | Evet | Etkinlik adı |
| `date` | Evet | Tarih (`YYYY-MM-DD`) |
| `time` | Hayır | Saat (`HH:MM`) |
| `location` | Hayır | Buluşma yeri |
| `activity_type` | Hayır | `run`, `hike`, `pilates` veya `yoga` |
| `level` | Hayır | `easy`, `moderate` veya `challenging` |
| `is_free` | Hayır | `true` / `false` |
| `price` | Hayır | Ücret (₺) |
| `coffee_type` | Hayır | Kahve türü |
| `description` | Hayır | Kısa açıklama |

## Vercel'e Yayınlama

1. GitHub reposunu [vercel.com](https://vercel.com) üzerinden import edin.
2. Framework Preset olarak **Vite** seçin.
3. Build ayarları otomatik algılanır (`npm run build`, output: `dist`).
4. "Deploy" butonuna tıklayın.

## Özel Domain Bağlama (kackarpeak.com)

1. Vercel proje ayarlarında **Settings → Domains** bölümüne gidin.
2. `kackarpeak.com` yazıp **Add** butonuna tıklayın.
3. Vercel'in verdiği DNS kayıtlarını domain sağlayıcınızda (ör. GoDaddy, Cloudflare) ekleyin:
   - **A kaydı:** `76.76.21.21` (veya Vercel'in gösterdiği IP)
   - **CNAME:** `www` → `cname.vercel-dns.com`
4. DNS yayılımını bekleyin (genelde birkaç dakika).

## Geliştirme Komutları

```bash
npm run dev       # Geliştirme sunucusu
npm run build     # Üretim derlemesi
npm run preview   # Derleme önizlemesi
npm run lint      # ESLint kontrolü
npm run lint:fix  # Otomatik düzeltme
```
