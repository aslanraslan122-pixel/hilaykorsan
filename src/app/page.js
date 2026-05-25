'use client';
import Link from 'next/link';

export default function Home() {
  const reviews = [
    {name: "Ahmet Y.", initials: "AY", text: "Havalimanına transfer için kullandım. Sürücü tam zamanında geldi, araç çok temizdi. Kesinlikle tavsiye ederim.", service: "Havalimanı Transferi"},
    {name: "Selin K.", initials: "SK", text: "Gece geç saatte eve dönmem gerekti. 5 dakikada kapıma geldi. Çok güvendim, teşekkürler.", service: "Gece Transferi"},
    {name: "Mehmet B.", initials: "MB", text: "Düğünümüz için VIP araç kiraladık. Hem şoför çok nazikti hem de araç mükemmeldi. Herkese öneririm.", service: "VIP Transfer"},
    {name: "Fatma D.", initials: "FD", text: "Hızlı ve güvenilir bir hizmet. Sürücü çok kibar ve yardımseverdi. Fiyatlar da çok uygun.", service: "Şehir İçi Transfer"},
    {name: "Kemal A.", initials: "KA", text: "Ankara yolculuğu için tercih ettim. Konforlu araç, güvenli sürüş. Bir dahaki seyahatimde de kullanacağım.", service: "Şehirlerarası Transfer"},
    {name: "Zeynep Y.", initials: "ZY", text: "Uçuşum gecikti, sürücü beni bekledi. Müşteri hizmetleri mükemmel. Teşekkür ederim!", service: "Havalimanı Transferi"},
    {name: "Hakan C.", initials: "HC", text: "10 kişilik grubumuz için doblo kiraladık. Hepimiz çok memnun kaldık, hizmet çok profesyonel.", service: "Grup Transferi"},
    {name: "Nilüfer S.", initials: "NS", text: "İş toplantısı için özel araç talep ettim. Profesyonelce karşılandım, tam istediğim hizmet.", service: "VIP Transfer"},
    {name: "Okan T.", initials: "OT", text: "Gece 02:00'de aradım, 8 dakikada geldi. 7/24 hizmet gerçekten çalışıyor. Süper!", service: "Gece Transferi"},
    {name: "Elif K.", initials: "EK", text: "Her gün işe gitmek için kullanıyorum. Zamanında geliyor, araç tertemiz. Mükemmel hizmet!", service: "Şehir İçi Transfer"},
    {name: "Burak A.", initials: "BA", text: "Sabah 04:00 uçağına yetişmem gerekiyordu. Tam saatinde kapımdaydı. Teşekkürler!", service: "Havalimanı Transferi"},
    {name: "Derya A.", initials: "DA", text: "Nişanımız için lüks araç kiraladık. Her şey kusursuzdu, sürücü çok beyefendiydi.", service: "VIP Transfer"},
  ];

  const districts = [
    {name: "Kadıköy", slug: "kadikoy"}, {name: "Beşiktaş", slug: "besiktas"}, {name: "Üsküdar", slug: "uskudar"},
    {name: "Fatih", slug: "fatih"}, {name: "Beyoğlu", slug: "beyoglu"}, {name: "Şişli", slug: "sisli"},
    {name: "Bakırköy", slug: "bakirkoy"}, {name: "Ataşehir", slug: "atasehir"}, {name: "Maltepe", slug: "maltepe"},
    {name: "Ümraniye", slug: "umraniye"}, {name: "Pendik", slug: "pendik"}, {name: "Kartal", slug: "kartal"},
    {name: "Tuzla", slug: "tuzla"}, {name: "Beykoz", slug: "beykoz"}, {name: "Sarıyer", slug: "sariyer"},
    {name: "Bahçelievler", slug: "bahcelievler"}, {name: "Bağcılar", slug: "bagcilar"}, {name: "Avcılar", slug: "avcilar"},
    {name: "Esenyurt", slug: "esenyurt"}, {name: "Beylikdüzü", slug: "beylikduzu"}, {name: "Başakşehir", slug: "basaksehir"},
    {name: "Küçükçekmece", slug: "kucukcekmece"}, {name: "Zeytinburnu", slug: "zeytinburnu"}, {name: "Eyüpsultan", slug: "eyupsultan"},
    {name: "Kağıthane", slug: "kagithane"}, {name: "Sultanbeyli", slug: "sultanbeyli"}, {name: "Sancaktepe", slug: "sancaktepe"},
    {name: "Çekmeköy", slug: "cekmekoy"}, {name: "Sultangazi", slug: "sultangazi"}, {name: "Gaziosmanpaşa", slug: "gaziosmanpasa"},
    {name: "Güngören", slug: "gungoren"}, {name: "Esenler", slug: "esenler"}, {name: "Bayrampaşa", slug: "bayrampasa"},
    {name: "Büyükçekmece", slug: "buyukcekmece"}, {name: "Arnavutköy", slug: "arnavutkoy"}, {name: "Çatalca", slug: "catalca"},
    {name: "Silivri", slug: "silivri"}, {name: "Şile", slug: "sile"}, {name: "Adalar", slug: "adalar"},
  ];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-grid"></div>
        <div className="hero-car-wrap">
          <img src="/car-hero.webp" alt="Hilay Korsan Taksi" className="hero-car-img" />
        </div>
        <div className="container hero-content">
          <div className="hero-badge">⚡ 7/24 Aktif Hizmet</div>
          <p className="hero-pre">İSTANBUL'UN EN UYGUN FİYATLI</p>
          <h1>KORSAN TAKSİ <span className="highlight">HİZMETİ</span></h1>
          <p className="hero-sub">
            İstanbul genelinde güvenli, hızlı ve ekonomik transfer. Havalimanı transferinden şehir içi yolculuğa kadar her yerde yanınızdayız.
          </p>
          <div className="hero-cta">
            <a href="tel:+905400015634" className="btn btn-primary btn-lg pulse">
              +90 540 001 56 34 — Hemen Ara
            </a>
            <a href="https://wa.me/905400015634" target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-lg">
              WhatsApp ile Yaz
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <strong>500+</strong>
              <span>Mutlu Yolcu</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <strong>7/24</strong>
              <span>Aktif Hizmet</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <strong>%100</strong>
              <span>Müşteri Memnuniyeti</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES BAR */}
      <div className="features-bar">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <strong>Dakik Teslimat</strong>
              <span>Ortalama 5 dk bekleme</span>
            </div>
            <div className="feature-item">
              <strong>Güvenli Yolculuk</strong>
              <span>Sigortalı araç ve sürücü</span>
            </div>
            <div className="feature-item">
              <strong>Uygun Fiyat</strong>
              <span>Taksimetreye göre daha ucuz</span>
            </div>
            <div className="feature-item">
              <strong>Kolay Rezervasyon</strong>
              <span>1 aramayla hazır</span>
            </div>
          </div>
        </div>
      </div>

      {/* HİZMETLER */}
      <section id="hizmetler" className="section bg-dark2">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Hizmetlerimiz</div>
            <h2>Her İhtiyacınıza Uygun<br /><span className="highlight">Transfer Çözümleri</span></h2>
            <p>Şehir içinden şehirlerarası transfere, havalimanından özel etkinliklere kadar geniş hizmet yelpazemizle her zaman yanınızdayız.</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">✈️</div>
              <h3>Havalimanı Transferi</h3>
              <p>İstanbul, Ankara ve tüm Türkiye havalimanlarına uygun fiyatlı, konforlu transfer hizmeti.</p>
              <a href="tel:+905400015634" className="service-link">Rezervasyon Yap →</a>
            </div>
            <div className="service-card popular-service">
              <div className="popular-badge">En Çok Tercih</div>
              <div className="service-icon">🚕</div>
              <h3>Şehir İçi Transfer</h3>
              <p>İstanbul genelinde hızlı, güvenli ve ekonomik şehir içi taksi hizmeti.</p>
              <a href="tel:+905400015634" className="service-link">Rezervasyon Yap →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">🛣️</div>
              <h3>Şehirlerarası Transfer</h3>
              <p>Türkiye'nin her iline güvenli ve konforlu şehirlerarası yolculuk imkânı.</p>
              <a href="tel:+905400015634" className="service-link">Rezervasyon Yap →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">👔</div>
              <h3>VIP & Özel Transfer</h3>
              <p>Düğün, nişan, iş toplantısı gibi özel günleriniz için lüks araç ve özel sürücü hizmeti.</p>
              <a href="tel:+905400015634" className="service-link">Rezervasyon Yap →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">🌙</div>
              <h3>Gece Transferi</h3>
              <p>Gece geç saatlerde güvenle eve dönmek için 7/24 aktif gece taksi hizmetimiz.</p>
              <a href="tel:+905400015634" className="service-link">Rezervasyon Yap →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">👥</div>
              <h3>Grup Transferi</h3>
              <p>Aile, arkadaş grupları ve kurumsal yolculuklar için geniş araç kapasitesi.</p>
              <a href="tel:+905400015634" className="service-link">Rezervasyon Yap →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ARAÇ FİLOSU */}
      <section id="araclar" className="section bg-dark">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Araç Filomuz</div>
            <h2>Modern ve <span className="highlight">Konforlu Araçlar</span></h2>
            <p>Bakımlı, temiz ve sigortalı araç filomuzla güvenli yolculuk garantisi veriyoruz.</p>
          </div>
          <div className="cars-grid">
            <div className="car-card">
              <div className="car-visual" style={{fontSize: '70px', textAlign: 'center', padding: '30px 0'}}>🚗</div>
              <div className="car-info">
                <h3>Sedan (Standart)</h3>
                <div className="car-specs">
                  <span>👤 1-4 kişi</span>
                  <span>🧳 2 bavul</span>
                  <span>❄️ Klima</span>
                </div>
                <p>Toyota Corolla, Hyundai Elantra ve benzer sedan araçlar.</p>
              </div>
            </div>
            <div className="car-card">
              <div className="car-visual" style={{fontSize: '70px', textAlign: 'center', padding: '30px 0'}}>🚙</div>
              <div className="car-info">
                <h3>SUV (Geniş)</h3>
                <div className="car-specs">
                  <span>👤 1-5 kişi</span>
                  <span>🧳 4 bavul</span>
                  <span>❄️ Klima</span>
                </div>
                <p>Ford Explorer, Toyota RAV4 ve benzer SUV araçlar.</p>
              </div>
            </div>
            <div className="car-card">
              <div className="car-visual" style={{fontSize: '70px', textAlign: 'center', padding: '30px 0'}}>🚐</div>
              <div className="car-info">
                <h3>Doblo (Grup)</h3>
                <div className="car-specs">
                  <span>👤 1-8 kişi</span>
                  <span>🧳 6 bavul</span>
                  <span>❄️ Klima</span>
                </div>
                <p>Fiat Doblo, Ford Tourneo ve benzer geniş araçlar.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NASIL ÇALIŞIR */}
      <section className="section bg-dark2">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Nasıl Çalışır?</div>
            <h2>3 Adımda <span className="highlight">Taksiniz Hazır</span></h2>
          </div>
          <div className="steps-grid">
            <div className="step">
              <div className="step-num">1</div>
              <h3>Bizi Arayın</h3>
              <p>+90 540 001 56 34 numaralı hattımızı arayın veya WhatsApp üzerinden mesaj atın.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-num">2</div>
              <h3>Adresinizi Verin</h3>
              <p>Nereden nereye gideceğinizi ve kaç kişi olduğunuzu bildirin. Fiyatı öğrenin.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-num">3</div>
              <h3>Kapınıza Geliriz</h3>
              <p>Ortalama 5-10 dakika içinde sürücünüz kapınızda olacak.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MÜŞTERİ YORUMLARI */}
      <section className="section bg-dark">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Müşteri Yorumları</div>
            <h2>Binlerce <span className="highlight">Mutlu Yolcu</span></h2>
            <div className="reviews-summary">
              <span className="stars">★★★★★</span>
              <strong>4.9 / 5</strong>
              <span className="review-count">(500+ değerlendirme)</span>
            </div>
          </div>
          <div className="marquee-wrapper">
            <div className="marquee-track">
              {/* İlk set */}
              {reviews.map((r, i) => (
                <div className="marquee-review-card" key={i}>
                  <div className="review-stars">★★★★★</div>
                  <p className="review-text">"{r.text}"</p>
                  <div className="review-author">
                    <div className="review-avatar">{r.initials}</div>
                    <div>
                      <strong>{r.name}</strong>
                      <span>{r.service}</span>
                    </div>
                  </div>
                </div>
              ))}
              {/* Sonsuz döngü için ikinci set */}
              {reviews.map((r, i) => (
                <div className="marquee-review-card" key={`dup-${i}`}>
                  <div className="review-stars">★★★★★</div>
                  <p className="review-text">"{r.text}"</p>
                  <div className="review-author">
                    <div className="review-avatar">{r.initials}</div>
                    <div>
                      <strong>{r.name}</strong>
                      <span>{r.service}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* İSTANBUL İLÇELERİ */}
      <section className="section bg-dark2">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">İstanbul Korsan Taksi</div>
            <h2>İstanbul'un Tüm İlçelerine<br /><span className="highlight">Korsan Taksi Hizmeti</span></h2>
            <p>İstanbul'un 39 ilçesinde 7/24 uygun fiyatlı korsan taksi çağırın. Hemen arayın, dakikalar içinde kapınızda olalım.</p>
          </div>
          <div className="districts-grid">
            {districts.map(d => (
              <Link href={`/istanbul/${d.slug}`} key={d.slug} className="district-card">
                <span className="district-icon">📍</span>
                <div className="district-info">
                  <strong>{d.name}</strong>
                  <span>Korsan Taksi</span>
                </div>
                <span className="district-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="section cta-banner">
        <div className="container cta-inner">
          <div>
            <h2>Hemen Rezervasyon Yapın!</h2>
            <p>7/24 aktif hattımızdan bizi arayın, en kısa sürede kapınızda olalım.</p>
          </div>
          <div className="cta-btns">
            <a href="tel:+905400015634" className="btn btn-dark btn-lg">+90 540 001 56 34</a>
            <a href="https://wa.me/905400015634" className="btn btn-whatsapp btn-lg">WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
