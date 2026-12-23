> **Coolify pilot dalı — DRAFT / HOLD:** Bu dal canlıya birleştirilmez. Teklif gönderimi ve ArvoOS analitiği bilinçli olarak devre dışıdır; ziyaretçi formuna veri girilmez. Ayrı Supabase/anahtar gerekmez. Yerel adres: `http://akademikmerkez-pilot.localhost`. CRM entegrasyonunun canlıya alınması ayrı onay ve uçtan uca doğrulama gerektirir.

# Akademik Merkez — Public Site

Next.js 14 ile hazırlanmış, tamamen statik (SSG) SEO odaklı tanıtım sitesi.

## Kurulum (yerel geliştirme)

```
npm install
cp .env.example .env.local   # değerleri kendi Supabase bilgilerinizle doldurun
npm run dev
```

## Ortam değişkenleri

`.env.example` dosyasına bakın; altı değişkenin her biri için eksik olduğunda
ne olacağı orada yazılı. `NEXT_PUBLIC_*` değişkenler Vercel proje ayarlarında
(Settings > Environment Variables) tanımlanmalıdır.

### Ticari unvan

Ticari unvan şu an sitede gösterilmiyor; footer ve KVKK metninde "AkademikMerkez" yazar.
Unvanı yeniden göstermek için Vercel'de `SITE_LEGAL_NAME` (ve varsa `SITE_MERSIS_NO`) ortam
değişkenini tanımlayıp yeniden deploy etmek yeterlidir (bkz. `lib/site.ts`).

## Kontroller

```
npm run typecheck
npm run lint
```

Her push ve PR'da `.github/workflows/ci.yml` ikisini de çalıştırır. Derleme
CI'da değil, Vercel tarafında yapılır.

## Yayına alma (Vercel)

1. Bu klasörü GitHub'daki `AkademikMerkez-site` reposuna yükleyin.
2. vercel.com'da "Add New... > Project" ile bu repoyu içe aktarın.
3. Environment Variables kısmına `.env.example`'daki değişkenleri girin.
   Zorunlu olan ikisi `NEXT_PUBLIC_SUPABASE_URL` ve
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`; gerisi boş bırakılabilir, her birinin
   varsayılanı örnek dosyada yazılı.
4. Deploy edin.
5. Vercel proje ayarlarından Domains kısmına `akademikmerkez.com` ve `www.akademikmerkez.com`
   ekleyin, verilen DNS kayıtlarını alan adı sağlayıcınızda (doruk.net) tanımlayın.

## Teklif Al formu nasıl çalışır?

Form, Supabase'de tanımlı `submit_public_lead` fonksiyonunu (bkz. ArvoOS reposundaki
`supabase/migrations/20260819000000_public_lead_intake.sql`) anon key ile çağırır.
Gelen talep, `akademikmerkez` organizasyonuna bağlı `crm_requests` tablosuna düşer ve
panelde CRM > Talepler sekmesinde görünür.
