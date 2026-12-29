# PrepLab_Frontend

PrepLab mülakat hazırlık platformunun arayüzü. React, TypeScript, MUI ve Vite kullanır.

## Gereksinimler

- Node.js 20.9 veya üzeri
- Yarn 1.x

## Çalıştırma

```bash
yarn install
yarn start
```

Uygulama `http://localhost:3000` adresinde açılır.

| Komut | Ne yapar |
|---|---|
| `yarn start` | Geliştirme sunucusunu başlatır |
| `yarn build` | Tip kontrolü yapar, yayın dosyalarını `build/` klasörüne yazar |
| `yarn preview` | `build/` klasörünü yerelde açar |
| `yarn typecheck` | Yalnızca tip kontrolü yapar |
| `yarn lint` | ESLint çalıştırır |

## Klasör yapısı

SupplyIn_Frontend ile aynı düzen kullanılır.

```
public/images/        Görseller
src/
  components/         Birden çok sayfada kullanılabilen bileşenler
  content/Pages/      Sayfalar; sayfaya özel bileşenler kendi components/ klasöründe
  hooks/              Ortak hook'lar (kaydırma animasyonları)
  layout/             Header ve Footer
  mock/               Örnek veriler
  model/              TypeScript tipleri
  router/             Her sayfa grubu için bir <ad>Routes klasörü ve routeItems.ts
  theme.ts            MUI teması, renkler ve ekran genişlikleri
```

Backend bağlanınca istekler `src/api/`, uygulama genelindeki durum (örneğin oturum) `src/context/` altına gelir.

## Yeni sayfa ekleme

1. `src/content/Pages/<Sayfa>/index.tsx` dosyasını oluştur.
2. `src/router/<sayfa>Routes/index.tsx` içinde sayfayı `lazy` ile tanımla.
3. Rotayı `src/router/routeItems.ts` dosyasına ekle.

## Eksikler

- Bekleme listesi formu e-posta adresini kaydetmez; bağlanacağı bir API henüz yok.
