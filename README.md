# NefisTech web sitesi

Bu proje GitHub Pages için hazırlanmış, sunucusuz/statik bir başlangıç sitesidir.

## Yayına alma

1. GitHub'da yeni bir **Public** repository oluşturun.
2. Bu klasördeki dosyaları repository'nin kök dizinine yükleyin.
3. `config.js` dosyasını açın ve size ait iletişim bilgilerini girin.
4. `robots.txt` ve `sitemap.xml` içindeki `YOUR-GITHUB-USERNAME` ve `YOUR-REPOSITORY` alanlarını değiştirin.
5. Repository > Settings > Pages bölümüne girin.
6. Deploy from a branch seçin, `main` ve `/ (root)` seçip kaydedin.

## İletişim ayarları

`config.js` içindeki:
- `publicEmail`: müşterilerin göreceği e-posta adresi
- `publicPhone`: herkese açık telefon
- `whatsappNumber`: ülke kodu dahil, yalnızca rakamlar

Kendi iletişim bilgileriniz değilse yayınlamayın.

## Ödeme bağlantıları

`config.js` içindeki `paymentLinks.webProject` ve `paymentLinks.subscription` alanlarına, ödeme kuruluşunun işletme hesabınız için oluşturduğu **barındırılan güvenli ödeme sayfası URL'sini** ekleyin.

Bu sitede kart numarası, CVV veya son kullanma tarihi alanı bulunmaz ve bulunmamalıdır. Kart verisini kendi sitenizde toplamayın. Ödeme kuruluşu ve ticari hesap doğrulaması tamamlanmadan gerçek ödeme almayın.

## Önemli yayın öncesi kontrol

- Henüz gerçek olmayan hizmetleri, müşteri logolarını veya referansları gerçekmiş gibi göstermeyin.
- Fiyatlar ve sözleşme koşulları netleşmeden ödeme bağlantısı açmayın.
- İşletme/şirket ve vergi bilgileri doğrulanmadan şirket unvanı, vergi numarası veya adres yayınlamayın.
- Gizlilik ve KVKK metinlerini gerçek veri işleme sürecinize göre hukuki destekle tamamlayın.
- GitHub Pages statik hostingdir; gerçek üyelik, SaaS veritabanı, yönetim paneli ve güvenli sunucu işlemleri için ayrıca backend gerekir.

## Dosyalar

- `index.html`: ana sayfa
- `payment.html`: ödeme yönlendirme sayfası
- `privacy.html`: gizlilik başlangıç metni
- `style.css`: tasarım
- `script.js`: menü ve iletişim formu
- `config.js`: iletişim ve ödeme bağlantıları


## Bu projedeki mevcut ayarlar

- İletişim e-postası ve telefon numarası `config.js` içinde henüz boş/yer tutucu durumdadır; yayından önce doldurulmalıdır.
- GitHub Pages ücretsiz adresi kullanılacak.
- Ödeme sağlayıcısı tercihi iyzico olarak kaydedildi; ödeme URL'leri bilerek boş bırakıldı.
- Ödeme hesabı onaylanıp işletme sahibi tarafından güvenli ödeme linkleri oluşturulmadan siteden ödeme alınamaz.
- `config.js` herkese açık bir dosyadır. Kişisel e-posta/telefon yayınlamadan önce bir yetişkinle birlikte değerlendirin; mümkünse yalnızca işletmeye ait ayrı iletişim adresi kullanın.
- Şirket unvanı, vergi bilgileri, sözleşmeler ve KVKK metni doğrulanmadan siteye eklenmemelidir.


### Kişisel iletişim bilgileri

Bu dağıtım paketinde kişisel e-posta ve telefon numarası bilerek yayınlanmadı. Herkese açık, işletmeye özel iletişim bilgileri ancak sorumlu yetişkinin onayıyla `config.js` dosyasına eklenmelidir.
