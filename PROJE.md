# Sunny Lilac Café — Proje Planı

- **Fikir:** Sunny Lilac Café — Geniş, aydınlık, pastel lila-krem-ahşap tonlarında, İngilizce arayüzlü 3B barista, kafe ve bahçe simülasyonu oyunu. İç mekânda birbirinden ayrı **Kahve Barı Köşesi**, **Tatlı Vitrini/Bölümü** ve **Study Alanı** (çalışma masaları, kitap/defter ve masa lambaları) bulunur; dış mekânda ise çiçekli bahçe, içinde yüzücülerin olduğu **mini havuz**, **çocuk oyun parkı** ve araçların yer aldığı **otopark** yer alır.
- **Kimin için:** Web tasarımı dersi sınıf jürisi, öğretim görevlisi ve tarayıcı tabanlı rahatlatıcı simülasyon oyunlarını seven kullanıcılar için.
- **His:** Sıcak, güneşli, tatlı ve akıcı bir tempo; krem, açık ahşap ve pastel lila tonlarıyla ferah bir kafe atmosferi.
- **İmza etkileşimi:** Barista ayrı kahve köşesinden içeceği, ayrı tatlı bölümünden tatlıyı hazırlayıp iç mekan, study alanı veya bahçedeki masalara sabır süresi dolmadan ulaştırır (+100 puan kazanır; yanlış ürün veya süre dolumunda -50 puan kaybeder).
- **Bölümler:** Başlangıç ekranı (Kafe tanıtımı, "Start Shift" butonu ve "How to Play" rehberi), 3B oyun sahnesi (iç mekânda ayrı Kahve Barı Köşesi, Tatlı Vitrini/Bölümü ve çalışma masaları, kitap/defter ve masa lambalarıyla Study Alanı; dış mekânda çiçekli bahçe, içinde yüzücülerin olduğu mini havuz, çocuk oyun parkı ve araçların yer aldığı otopark), üst bilgi paneli (puan, vardiya süresi, eldeki ürün), vardiya sonu özet ekranı ve "How It Was Built & Credits" penceresi.
- **Diğer etkileşimler:** WASD / Yön tuşlarıyla karakter hareketi ve çarpışma kontrolü, E / Space ile ürün hazırlama, çöp kutusuna atma ve servis etme, Web Audio API ile onay ve uyarı ses efektleri.
- **Görsel dil:** Sıcak gün ışığı alan, krem-ahşap-pastel lila renk paletine sahip, stilize low-poly 3B sahne ve aynı görsel aileden üretilmiş tutarlı tanıtım/kart görselleri.
- **Üretilecek görseller:**
  1. `resimler/cafe-hero.png` (16:9) — Başlangıç ekranı arka planı ve kartı için güneşli, bahçeli kafe genel görünümü.
  2. `resimler/coffee-menu.png` (1:1) — Menü rehberinde kullanılacak kahve çeşitleri görseli.
  3. `resimler/dessert-menu.png` (1:1) — Menü rehberinde kullanılacak tatlı çeşitleri görseli.
- **Teknolojiler:**
  - `three.js` (with `@react-three/fiber` & `@react-three/drei`): Tarayıcıda iç mekan, bahçe, karakter ve kafe eşyalarından oluşan 3B sahneyi, ışığı ve kamerayı kurar.
  - `react` (with `vite`): Oyun arayüzünü (HUD, menüler, puan ve süre göstergelerini) bileşen yapısıyla yönetir ve GitHub Pages için statik olarak derler.
- **Yapım planı:**
  - [x] Adım 1: Proje klasör yapısını (`resimler`, `videolar`), `PROJE.md` ve `AGENTS.md` dosyalarını oluştur.
  - [x] Adım 2: Başlangıç ekranını, "How to Play" rehberini ve `resimler/` klasöründeki kafe görsellerini arayüze entegre et ve tarayıcıda doğrula. (`HUD.jsx` içinde başlangıç ekranı, "How to Play" ile "Menu Guide" rehberleri ve `resimler/cafe-hero.jpg`, `resimler/coffee-menu.jpg`, `resimler/dessert-menu.jpg` görselleri arayüze entegre edildi.)
  - [ ] Adım 3: 3B sahnede ayrı kahve barı köşesi, ayrı tatlı bölümü, study alanı, çiçekli bahçe, yüzücülü mini havuz, çocuk parkı ve otopark yerleşimini çarpışma kontrollü barista hareketiyle kur.
  - [ ] Adım 4: Müşteri akışı, sipariş balonları, sabır çubuğu, +100/-50 puanlama ve Web Audio ses efektlerini tamamla.
  - [ ] Adım 5: "How It Was Built & Credits" penceresini, `README.md` raporunu ve GitHub Pages statik derleme (`dist/`) ayarlarını tamamla.
- **Sonra:** Çok oyunculu mod, günlük kafe dekorasyon yükseltmeleri ve ekstra mevsimlik menü tarifleri.
