<div align="center">

# Kanser Destek

**Kanser hastaları ve yakınları için sade bir bilgi ve deneyim uygulaması.**

Altı temel konuyu Türkçe anlatır, konularda arama yapar ve kullanıcının kendi hikayesini cihazında saklamasını sağlar. React Native ve Expo ile yazıldı.

[![CI](https://github.com/sayko89/cancer-support-app/actions/workflows/ci.yml/badge.svg)](https://github.com/sayko89/cancer-support-app/actions/workflows/ci.yml)
[![Testler](https://img.shields.io/badge/testler-18%20ge%C3%A7iyor-1d7a4f)](test/)
[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2058-0b1b24)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.88-1764d8)](https://reactnative.dev)
[![Lisans: MIT](https://img.shields.io/badge/lisans-MIT-6b8591)](LICENSE)

[Kurulum](#kurulum) · [Nasıl çalışır?](#nasıl-çalışır) · [Veriler ve gizlilik](#veriler-ve-gizlilik) · [Sınırlar](#sınırlar)

</div>

![Dört ekran: bilgi konuları, yan etkiler konusu, hikaye listesi ve hikaye yazma formu](docs/images/ekranlar.png)

<div align="center"><sub>Ekran görüntüleri web sürümünden alındı. Kullanıcı ve hikayeler örnektir.</sub></div>

> **Bu uygulama tıbbi tavsiye vermez.** Metinler genel bilgidir ve bir hekim tarafından incelenmedi. Tanı ve tedavi için doktoruna danış, acil durumda 112'yi ara.

Kanser Destek, verilen bir tasarım panosu ve teknik gereksinimlere göre geliştirilen bir öğrenci projesidir. İlk sürümü Mart 2026'da yazıldı. 1.1.0 sürümünde Expo SDK 58'e geçti, arayüzün tamamı Türkçe oldu, arama ve cihazda kayıt eklendi.

## Ne yapıyor?

| Ekran | İçerik |
|---|---|
| **Bilgi** | Tanı, tedavi, yan etkiler, beslenme, duygusal destek ve tedavi sonrası. Arama Türkçe harflere takılmaz: "AĞRI" ile "agri" aynı sonucu verir. |
| **Konu** | Bölümlere ayrılmış metin, gerekiyorsa en üstte uyarı (örneğin tedavi sırasında ateş) ve ABD Ulusal Kanser Enstitüsü'nün (NCI) ilgili sayfasına bağlantı |
| **Hikayeler** | Kullanıcının kendi hikayeleri ve "Örnek" etiketli altı kurgusal hikaye |
| **Paylaş** | Hasta, hasta yakını ya da tedavisi biten olarak hikaye yazma formu |
| **Profil** | Hesap bilgileri ve çıkış |

## Kurulum

Node.js 22.13+ gerekir.

```bash
git clone https://github.com/sayko89/cancer-support-app.git
cd cancer-support-app
npm ci
npm start
```

| Nerede? | Nasıl? |
|---|---|
| Telefon | [Expo Go](https://expo.dev/go) ile terminaldeki QR kodu okut. Expo Go'nun SDK 58'i desteklemesi gerekir. |
| Tarayıcı | `npm run web` |
| Android emülatörü | `npm run android` |
| iOS simülatörü (macOS) | `npm run ios` |

Denemek için `ayse@ornek.com` gibi bir e-posta ve rastgele bir şifre yeterli. Şifre kontrol edilmez, gerçek şifreni yazma.

## Nasıl çalışır?

```mermaid
flowchart LR
  G[Giriş / Kayıt] --> S[SessionContext<br/>ad, e-posta]
  S -->|oturum varsa| T[Sekmeler]
  T --> B[Bilgi] --> K[Konu]
  T --> H[Hikayeler]
  T --> P[Paylaş]
  T --> R[Profil]
  I[(data/infos.js)] --> B
  P -->|doğrula, ekle| E[ExperiencesContext]
  E --> H
  S <--> D[(AsyncStorage<br/>cihaz)]
  E <--> D
```

1. **Oturum.** Uygulama açılırken cihazdaki oturumu okur. Oturum yoksa sekmelere adresten de girilemez (Expo Router `Stack.Protected`).
2. **Bilgi.** Konular `data/infos.js` içinde bölüm, metin ve madde olarak durur. Arama başlıkta ve bütün metinde çalışır.
3. **Hikaye.** Form başlığı, metni ve kategoriyi kontrol eder, hikayeyi cihaza yazar. Hikayeyi yalnızca yazan hesap görür ve silebilir.

Doğrulama, arama ve oturum kuralları `lib/` altında arayüzden ayrı durur, bu yüzden telefon ya da emülatör olmadan test edilir.

## Veriler ve gizlilik

- Sunucu yok. Ad, e-posta ve hikayeler yalnızca cihazda (`AsyncStorage`) saklanır, hiçbir yere gönderilmez.
- Şifre saklanmaz.
- Kayıtlar şifrelenmez ve girişte kimlik doğrulanmaz. Aynı cihazda e-postanı yazan biri hikayelerini görebilir.
- NCI bağlantıları tarayıcıda açılır.

## Testler

| Komut | Ne yapar? |
|---|---|
| `npm test` | 18 test: form doğrulama, arama, hikaye ekleme ve silme, oturum, içerik ve renk kontrastı |
| `npm run build:web` | Web sürümünü `dist/` klasörüne derler |

GitHub Actions her push'ta testleri çalıştırır ve uygulamayı web, Android ve iOS için paketler.

## Sınırlar

- Hikayeler kullanıcılar arasında paylaşılmaz; bunun için sunucu ve içerik denetimi gerekir.
- Tıbbi metinler uzman onayından geçmedi. Ateş uyarısı, evreler ve tedavi türleri NCI sayfalarıyla karşılaştırıldı, metnin geri kalanı satır satır kontrol edilmedi. Bağlantı verilen sayfalar İngilizcedir.
- 1.1.0 sürümü tarayıcıda uçtan uca denendi. Android ve iOS paketleri derleniyor ama gerçek telefonda henüz denenmedi.
- Hesap silme ve şifre sıfırlama yok.

## Depo yapısı

```
app/          Ekranlar (Expo Router): giriş, sekmeler, konu detayı
components/   Kartlar, form alanı, uyarı kutusu, düğme
context/      Oturum ve hikaye durumu
data/         Bilgi konuları ve örnek hikayeler
hooks/        Cihazda saklanan durum (usePersistentState)
lib/          Doğrulama, arama, oturum, tarih ve kategori kuralları
test/         Birim testleri (node:test)
docs/images/  Ekran görüntüleri
```

## Lisans

Kod [MIT](LICENSE) lisanslıdır.

---

<div align="center"><sub>Safiye Özkan · Samsun Üniversitesi, Yazılım Mühendisliği</sub></div>
