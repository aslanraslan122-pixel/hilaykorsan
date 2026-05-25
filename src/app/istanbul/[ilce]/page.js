const districtData = {
  kadikoy: "Kadıköy", besiktas: "Beşiktaş", uskudar: "Üsküdar", fatih: "Fatih",
  beyoglu: "Beyoğlu", sisli: "Şişli", bakirkoy: "Bakırköy", atasehir: "Ataşehir",
  maltepe: "Maltepe", umraniye: "Ümraniye", pendik: "Pendik", kartal: "Kartal",
  tuzla: "Tuzla", beykoz: "Beykoz", sariyer: "Sarıyer", bahcelievler: "Bahçelievler",
  bagcilar: "Bağcılar", avcilar: "Avcılar", esenyurt: "Esenyurt", beylikduzu: "Beylikdüzü",
  basaksehir: "Başakşehir", kucukcekmece: "Küçükçekmece", zeytinburnu: "Zeytinburnu",
  eyupsultan: "Eyüpsultan", kagithane: "Kağıthane", sultanbeyli: "Sultanbeyli",
  sancaktepe: "Sancaktepe", cekmekoy: "Çekmeköy", sultangazi: "Sultangazi",
  gaziosmanpasa: "Gaziosmanpaşa", gungoren: "Güngören", esenler: "Esenler",
  bayrampasa: "Bayrampaşa", buyukcekmece: "Büyükçekmece", arnavutkoy: "Arnavutköy",
  catalca: "Çatalca", silivri: "Silivri", sile: "Şile", adalar: "Adalar"
};

export async function generateStaticParams() {
  return Object.keys(districtData).map(slug => ({ ilce: slug }));
}

export async function generateMetadata({ params }) {
  const p = await params;
  const ilce = districtData[p.ilce] || p.ilce;
  return {
    title: `${ilce} Korsan Taksi | 7/24 Uygun Fiyatlı - Hilay Taksi`,
    description: `${ilce} korsan taksi numarası. ${ilce} bölgesinde 7/24 güvenli, hızlı ve uygun fiyatlı korsan taksi hizmeti. Dakikalar içinde kapınızda!`,
  };
}

export default async function IlcePage({ params }) {
  const p = await params;
  const ilce = districtData[p.ilce] || p.ilce;
  
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg"></div>
        <div className="container page-hero-content">
          <div className="section-tag">{ilce.toUpperCase()} KORSAN TAKSİ</div>
          <h1>{ilce}<br /><span className="highlight">Korsan Taksi Hizmeti</span></h1>
          <p>{ilce} bölgesinde 7/24 güvenli, hızlı ve uygun fiyatlı korsan taksi hizmeti. Dakikalar içinde kapınızda!</p>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container">
          <div className="cta-box">
            <h2>{ilce} Korsan Taksi Çağır</h2>
            <p>7/24 aktif hattımızdan hemen korsan taksi çağırın. Ortalama 5-10 dakikada kapınızda.</p>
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
            <h2>{ilce} Korsan Taksi <span className="highlight">Avantajları</span></h2>
          </div>
          <div className="neden-biz-grid" style={{marginTop: '40px'}}>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">⚡</span>
              <h4>Hızlı Erişim</h4>
              <p>{ilce} bölgesinde her an hazır bekleyen araçlarımızla dakikalar içinde yanınızdayız.</p>
            </div>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">💰</span>
              <h4>Uygun Fiyat</h4>
              <p>{ilce} çıkışlı tüm yolculuklarınızda taksimetreye göre çok daha uygun fiyatlar.</p>
            </div>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">🛡️</span>
              <h4>Güvenli Yolculuk</h4>
              <p>Sigortalı araçlar, belgeli sürücüler ve 7/24 müşteri desteği.</p>
            </div>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">📞</span>
              <h4>7/24 Destek</h4>
              <p>Gece gündüz demeden {ilce} bölgesinde güvenle ulaşım sağlayın.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container">
          <div className="section-header">
            <h2>{ilce} Bölgesinde <span className="highlight">Hizmetlerimiz</span></h2>
          </div>
          <div className="services-grid" style={{marginTop: '40px'}}>
            <div className="service-card">
              <div className="service-icon">✈️</div>
              <h3>{ilce} Havalimanı Transferi</h3>
              <p>{ilce} bölgesinden İstanbul Havalimanı ve Sabiha Gökçen'e uygun fiyatlı transfer.</p>
              <a href="tel:+905400015634" className="service-link">Hemen Ara →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">🚕</div>
              <h3>{ilce} Şehir İçi Taksi</h3>
              <p>{ilce} bölgesinde hızlı ve ekonomik şehir içi taksi hizmeti.</p>
              <a href="tel:+905400015634" className="service-link">Hemen Ara →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">🌙</div>
              <h3>{ilce} Gece Transferi</h3>
              <p>Gece geç saatlerde {ilce} bölgesinden güvenle eve dönün.</p>
              <a href="tel:+905400015634" className="service-link">Hemen Ara →</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
