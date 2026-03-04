# Kanser Bilgilendirme ve Deneyim Paylaşımı Mobil Uygulaması

Bu proje, kanser hastaları ve hasta yakınlarının temel bilgilere daha düzenli ve erişilebilir bir şekilde ulaşabilmesini sağlamak amacıyla geliştirilmiş bir mobil uygulamadır. Uygulama aynı zamanda kullanıcıların kendi deneyimlerini paylaşabilecekleri basit bir yapı sunarak, bilgilendirici içeriği sosyal etkileşimle desteklemeyi hedefler.

Proje, verilen tasarım panosu ve teknik gereksinimler doğrultusunda, çalışır, sade ve anlaşılır bir mobil uygulama ortaya koymayı amaçlayan bir öğrenci çalışmasıdır.

---

## Kurulum ve Çalıştırma

Bu uygulama React Native ve Expo kullanılarak geliştirilmiştir.

### Gereksinimler

- Node.js (v18 veya üzeri)
- npm
- Expo CLI

### Kurulum

```bash
npm install
```

### Çalıştırma

```bash
npx expo start
```

Uygulama, Android emülatör veya Expo Go yüklü bir Android cihaz üzerinde çalıştırılabilir.

---

## Kullanılan Teknolojiler

- React Native
- Expo
- Expo Router (sayfalar arası geçişler için)
- JavaScript
- Context API (basit state yönetimi)
- Mock veri yapıları (backend kullanılmamıştır)

---

## Uygulama Kapsamı ve Özellikler

- **Giriş ve kayıt ekranları** (örnek/mok doğrulama)
- **Bilgilendirme ana ekranı**
  - Liste–detay yapısı
- **Detay ekranı**
  - Seçilen bilginin tam içeriğinin görüntülenmesi
- **Deneyim paylaşım ekranı**
  - Form aracılığıyla deneyim ekleme
  - Paylaşılan deneyimlerin listelenmesi
- **Profil ekranı**
  - Statik kullanıcı bilgileri
  - Oturumdan çıkış

Uygulama boyunca temel navigasyon, veri akışı ve kullanıcı etkileşimleri gözetilmiştir.

---

## Hedef Kullanıcı Kitlesi

- Kanser hastaları
- Hasta yakınları
- Sağlıkla ilgili temel bilgilere sade bir arayüzle ulaşmak isteyen kullanıcılar

---

## Ele Alınan Problem

Kanserle ilgili bilgilere erişim çoğu zaman:

- Dağınık kaynaklar
- Bilgi kirliliği
- Kullanımı zor dijital platformlar üzerinden sağlanmaktadır.

Bu proje, temel bilgilendirme içeriklerini tek bir mobil uygulama altında toplayarak, kullanıcıya daha düzenli ve anlaşılır bir deneyim sunmayı amaçlamaktadır. Deneyim paylaşımı özelliği ise kullanıcılar arasında dolaylı bir sosyal destek alanı oluşturmayı hedefler.

---

## Tasarım Yaklaşımı

Uygulamanın tasarımı, verilen pano referans alınarak geliştirilmiştir. Bu doğrultuda:

- Sade ve dikkat dağıtmayan bir arayüz
- Okunabilirlik öncelikli tipografi
- Güven hissi veren yumuşak renk tonları tercih edilmiştir.

Tasarımda görsel karmaşadan kaçınılarak, kullanıcı deneyiminin ön planda tutulması amaçlanmıştır.

---

## Teslim Kapsamı

- Public GitHub reposu
- Çalışır kaynak kod
- (Opsiyonel) APK veya Expo çalıştırma bağlantısı

---

## Not

Bu proje bir öğrenci çalışmasıdır. Gerçek kullanıcı doğrulama, veri tabanı veya sunucu tarafı entegrasyonları kapsam dışı bırakılmıştır.

Amaç, mobil uygulama geliştirme sürecini planlama, uygulama ve teslim aşamalarıyla birlikte deneyimlemektir.
