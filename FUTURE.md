# PelviX — Future Plans & Brainstorm

Erkek cinsel sağlığı + wellness platformu. Şu an: kegel tracker MVP.
Bu dosya canlı bir brainstorm — fikirler olgunlaştıkça PHASES.md'ye taşınır.

Last updated: 2026-06-08

---

## Monetizasyon Kararı

**Model: Freemium**

Neden: Kegel app indirmek zaten bir ego bariyeri. Kullanıcı önce "deneyelim" demeli.
Alışkanlık oluştuktan sonra (2-3 hafta) premium geçiş çok daha kolay.

### Ücretsiz Tier
- 2 egzersiz (Hızlı Kegel + Uzun Tutma)
- 7 günlük streak takibi
- Temel haftalık istatistik
- Günlük hatırlatıcı

### Premium Tier (~$4.99/ay veya $29.99/yıl)
- Tüm egzersizler + yeni programlar
- Semptom & ilerleme günlüğü
- AI program önerisi
- Gelişmiş analytics (aylık trend, kişisel rekoru)
- Özel egzersiz oluşturucu
- Haptic + ses geri bildirimi
- İçerik kütüphanesi (makaleler, rehberler)

---

## Özellik Fikirleri

### 🏋️ Egzersiz & Program

**Yapılandırılmış Programlar**
- 30 günlük başlangıç programı — her gün farklı egzersiz, kademeli zorluk
- 8 haftalık "güçlendirme" programı — bilimsel protokole dayalı
- PE (erken boşalma) odaklı protokol
- ED (erektil disfonksiyon) destek protokolü
- Prostat sağlığı programı (post-operatif için ayrı)
- "Bakım modu" — haftada 3 gün, kazanılanı korumak için

**Özel Egzersiz Builder**
- Kullanıcı kendi hold/rest/set değerlerini ayarlayabilir
- Premium kullanıcı kendi programını kaydedip adlandırır
- İsim: "Benim Programım - Hafta 3"

**Adaptif Zorluk**
- Streak + tamamlama oranına bakarak otomatik zorluk önerisi
- "Geçen hafta tüm seansları tamamladın, bir adım yukarı çıkmaya hazır mısın?"

---

### 📊 Takip & Analytics

**Semptom Günlüğü**
- Günlük kısa check-in (30 saniye): enerji, cinsel sağlık, idrar kontrolü (1-5 skala)
- Subjektif ilerleme notu — serbest metin
- Grafikte egzersiz × semptom korelasyonu
- "6 hafta önceyle kıyasla" raporu

**Gelişmiş İstatistikler**
- En uzun streak, kişisel rekort
- Toplam kas kasılma süresi (saniye cinsinden)
- Haftalar arası trend (artıyor mu azalıyor mu)
- En sık yapılan egzersiz
- Ortalama seans süresi

**Haftalık Özet Bildirimi**
- Her Pazar: "Bu hafta X seans, Y tekrar — geçen haftadan %Z daha iyi"

---

### 🧠 İçerik & Eğitim

**Bilgi Kütüphanesi**
- "Kegel nedir ve neden önemli?" — video + metin
- Pelvik taban anatomisi — interaktif görsel
- Sık sorulan sorular (doğru kas mı kasıyorum? ne zaman sonuç görürüm?)
- Araştırma özeti — klinik çalışmaların sade dille özeti

**Rehberli Seanslar**
- Sesli anlatım ile yönlendirmeli egzersiz
- Nefes tekniği rehberi (Nefes + Kegel için)
- Meditasyon tarzı farkındalık seansı

**Push Notification İçeriği**
- Motivasyon mesajları (Türkçe, samimi ton)
- Haftalık ilerleme bildirimi
- "X gün oldu, streaki kırma" hatırlatıcısı
- Bilgi kartları — her Çarşamba kısa bir gerçek

---

### 🤖 AI Özellikleri

**Kişiselleştirilmiş Program Önerisi**
- Kullanıcı hedefini seçer (kontrol, güç, cinsel sağlık)
- Mevcut seviyesini girer (başlangıç / orta / ileri)
- Claude API ile 4 haftalık program oluşturur
- Her hafta başı program güncellenir

**Akıllı Seans Analizi**
- "Bu hafta rest fazını çok atlıyorsun — dinlenme de egzersiz kadar önemli"
- Tamamlama oranına göre öneride bulunur

**Soru-Cevap Asistanı** (ileride)
- "Kegel yaparken yanma hissediyorum normal mi?" → bilgi tabanına dayalı yanıt
- Tıbbi tavsiye değil, bilgi kaynağı olarak konumlandır

---

### 🎮 Gamification & Motivasyon

**Rozet Sistemi**
- "İlk Seans" — ilk egzersizi tamamla
- "Demir İrade" — 7 gün streak
- "Ayın Atleti" — 30 gün streak
- "Piramit Ustası" — Piramit egzersizini 10 kez tamamla
- "Sabah Kuşu" — 3 sabah seansı (08:00 öncesi)
- Rozet koleksiyonu ekranı

**Seviye Sistemi**
- Başlangıç → Geliştirici → İleri → Usta → Elit
- Seviye atlamak yeni egzersizlerin kilidini açar
- Profil ekranında seviye rozeti görünür

**Haftalık Meydan Okuma**
- "Bu hafta 5 seans tamamla" → özel rozet
- Belirli egzersizi X kez yap → bonus streak freeze

**Streak Freeze**
- Premium: ayda 2 kez "freeze" hakkı — streak kırılmadan bir gün atlanabilir

---

### ⚙️ UX & Teknik İyileştirmeler

**Onboarding Akışı**
- Hedef seçimi: kontrol / güç / cinsel sağlık / genel wellness
- Seviye testi: 3 soru ile başlangıç programı belirlenir
- Hatırlatıcı kurulumu ilk günde
- İlk egzersiz rehberli yapılır

**Widget (iOS/Android)**
- Bugünkü seans durumu
- Streak sayacı
- Hızlı başlat butonu

**Apple Watch / WearOS**
- Seans takibi bileğinden
- Haptic feedback bilekten
- Bağımsız seans başlatma

**Sesli Komut / Siri Shortcut**
- "Hey Siri, PelviX başlat"

**Veri Yedekleme**
- iCloud (iOS) / Google Drive (Android) ile opsiyonel yedekleme
- Cihaz değişiminde veri taşıma

**Dark/Light Mode**
- Şu an sadece dark — light mode tercihi ekle

---

### 💰 Gelir Modeli Detayı

**Freemium Geçiş Noktaları**
- 3. günde: "Uzun Tutma ve Piramit premium'da seni bekliyor"
- 7. günde (streak): "Streakini koru — premium ile streak freeze kazan"
- İlk semptom log denemesinde: paywall
- 14. günde: kişisel rapor özeti → "Aylık rapor premium'da"

**Fiyatlandırma Fikirleri**
- Aylık: $4.99
- Yıllık: $29.99 (~%50 indirim)
- Ömür boyu: $59.99 (launch promosyonu)

**Gelecekte: B2B**
- Üroloji klinikleri için white-label versiyon
- Fizyoterapist dashboard — hasta ilerlemesini takip
- Sigorta / kurumsal wellness paketleri

---

## Önceliklendirme (Rough)

### v1.1 — Hemen Sonra
- Onboarding akışı
- Rozet sistemi (5-6 rozet)
- Haftalık özet bildirimi
- Streak freeze (1 hak)

### v1.2 — 1-2 Ay
- Semptom günlüğü
- 30 günlük yapılandırılmış program
- Premium paywall + RevenueCat entegrasyonu

### v2.0 — 3-6 Ay
- AI program önerisi (Claude API)
- Gelişmiş analytics
- İçerik kütüphanesi
- Apple Watch desteği

### v3.0 — 6-12 Ay
- Sesli rehberli seanslar
- B2B / klinik dashboard
- Çoklu dil (EN, ES)

---

## Açık Sorular

- Semptom takibinde hangi metrikler en değerli? (klinik araştırma lazım)
- AI asistan için Claude API mi, başka model mi?
- RevenueCat mı yoksa Superwall mı paywall için?
- App Store'da "sexual health" kategorisi mi, "health & fitness" mi? (ASO etkisi)
- Türkçe mi önce, İngilizce mi? İki dil birden mi?
- Klinik danışman gerekli mi (içerik doğruluğu için)?