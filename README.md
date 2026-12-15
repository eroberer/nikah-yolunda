# Nikah Yolunda 💍

İstanbul'da evlenecek çiftler için nikah hazırlık rehberi: sağlık raporu geçerlilik hesaplayıcı (180 gün kuralı), 39 ilçe için nikah randevusu rehberi ve gerekli belgeler listesi.

🔗 **Canlı:** [eroberer.github.io/nikah-yolunda](https://eroberer.github.io/nikah-yolunda/)

## Özellikler

### 🩺 Sağlık Raporu Geçerlilik Hesaplayıcı
Evlilik sağlık raporları **180 gün (6 ay)** geçerlidir. Takvimden nikah tarihinizi seçin, uygulama size:
- Raporu alabileceğiniz **en erken tarihi**,
- Bugün rapor alıp alamayacağınızı,
- Rapor alma döneminin başlamasına **kaç gün kaldığını**

gösterir. Bu tarihten önce alınan raporlar nikah gününde geçersiz sayılır.

### 📍 Randevu Rehberi (39 İlçe)
İstanbul'un 39 ilçesinin her biri için nikah başvurusu randevusunun nereden alındığını gösterir:
- **e-Devlet** üzerinden randevu veren ilçeler
- **Belediyenin kendi sitesi** veya çağrı merkezi üzerinden randevu veren ilçeler

İlçeyi seçtiğinizde ilgili randevu sayfasına tek tıkla gidebilirsiniz.

### 📄 Gerekli Belgeler
Nikah başvurusu için istenen belgelerin listesi:
- Nüfus cüzdanı aslı ve fotokopisi
- Vesikalık fotoğraf (4 veya 6 adet)
- Evlenme sağlık raporu
- Evlenme cüzdanı ücreti makbuzu

> ℹ️ Belge ve randevu koşulları belediyeye göre değişebilir; başvurmadan önce ilgili belediyeden teyit etmenizi öneririz.

## Teknolojiler

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://motion.dev) (animasyonlar)
- [react-day-picker](https://daypicker.dev) + [date-fns](https://date-fns.org) (takvim ve tarih hesapları)
- [Lucide](https://lucide.dev) (ikonlar)
- [GitHub Pages](https://pages.github.com) (yayın; `main`'e her push'ta GitHub Actions ile otomatik derlenip yayınlanır)

## Yerel Geliştirme

```bash
npm install
npm run dev      # geliştirme sunucusu
npm run build    # üretim derlemesi (dist/)
npm run preview  # derlemeyi önizle
npm run lint     # ESLint
```

## Proje Yapısı

```
src/
├── components/
│   ├── Header.tsx
│   ├── HealthReportCalculator.tsx   # 180 gün hesaplayıcı
│   ├── DistrictGuide.tsx            # ilçe randevu rehberi
│   └── RequiredDocs.tsx             # gerekli belgeler
└── utils/
    └── districts.ts                 # ilçe listesi ve randevu bağlantıları
```

İlçe bilgisi eklemek veya güncellemek için `src/utils/districts.ts` dosyasını düzenleyin.
