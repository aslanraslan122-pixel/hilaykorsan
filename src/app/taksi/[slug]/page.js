function slugToName(slug) {
  return slug
    .replace(/-korsan-taksi(-\d+)?$/, '') // Remove suffix
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export async function generateMetadata({ params }) {
  const p = await params;
  const name = slugToName(p.slug);
  return {
    title: `${name} Korsan Taksi | En Uygun Fiyatlı Transfer - Hilay Taksi`,
    description: `${name} korsan taksi numarası. ${name} ve çevresinde 7/24 güvenli, hızlı ve uygun fiyatlı korsan taksi hizmeti. Hemen arayın: +90 540 001 56 34`,
  };
}

export default async function TaksiPage({ params }) {
  const p = await params;
  const name = slugToName(p.slug);

  return (
    <>
      <section className="page-hero">
        <div className="hero-bg"></div>
        <div className="container page-hero-content">
          <div className="section-tag">{name.toUpperCase()} KORSAN TAKSİ</div>
          <h1>{name}<br /><span className="highlight">Korsan Taksi Hizmeti</span></h1>
          <p>{name} lokasyonunda ve tüm İstanbul genelinde 7/24 güvenli, hızlı ve uygun fiyatlı VIP transfer ayrıcalığı. Hemen arayın, dakikalar içinde kapınızda olalım.</p>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container">
          <div className="cta-box">
            <h2>{name} Korsan Taksi Çağır</h2>
            <p>{name} çıkışlı veya varışlı tüm yolculuklarınızda VIP araçlarımızla hizmetinizdeyiz. 7/24 kesintisiz iletişim hattımızdan bize ulaşın.</p>
            <div className="cta-btns" style={{justifyContent: 'center'}}>
              <a href="tel:+905400015634" className="btn btn-primary btn-lg">📞 Hemen Ara — +90 540 001 56 34</a>
              <a href="https://wa.me/905400015634" className="btn btn-whatsapp btn-lg">💬 WhatsApp ile Yaz</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark2">
        <div className="container">
          <div className="section-header">
            <h2>Neden Bizimle <span className="highlight">Yolculuk Etmelisiniz?</span></h2>
          </div>
          <div className="neden-biz-grid" style={{marginTop: '40px'}}>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">⚡</span>
              <h4>Dakik Teslimat</h4>
              <p>{name} bölgesine en hızlı şekilde araç yönlendiriyoruz. Bekleme süresini minimuma indiriyoruz.</p>
            </div>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">💰</span>
              <h4>Özel Teklifler</h4>
              <p>Taksimetre stresine son. {name} rotanız için yolculuk öncesi net fiyat garantisi veriyoruz.</p>
            </div>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">🛡️</span>
              <h4>VIP Konfor</h4>
              <p>Tüm araçlarımız sigortalı, klimalı ve temizdir. Seyahatiniz boyunca maksimum konfor yaşarsınız.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container">
          <div className="section-header">
            <h2>{name} <span className="highlight">Hizmet Detayları</span></h2>
          </div>
          <div className="services-grid" style={{marginTop: '40px'}}>
            <div className="service-card">
              <div className="service-icon">✈️</div>
              <h3>Havalimanı Transferi</h3>
              <p>{name} ile İstanbul ve Sabiha Gökçen havalimanları arası valiz destekli VIP transfer.</p>
              <a href="tel:+905400015634" className="service-link">Hemen Ara →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">🚕</div>
              <h3>Şehirlerarası Yolculuk</h3>
              <p>{name} çıkışlı Türkiye'nin her yerine güvenli ve uygun fiyatlı şehirlerarası transfer.</p>
              <a href="tel:+905400015634" className="service-link">Hemen Ara →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">🌙</div>
              <h3>7/24 Aktif Hizmet</h3>
              <p>Gece geç saatler fark etmeksizin {name} bölgesinden bizi dilediğiniz an çağırabilirsiniz.</p>
              <a href="tel:+905400015634" className="service-link">Hemen Ara →</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
