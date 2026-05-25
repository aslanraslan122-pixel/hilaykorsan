import { semtSlugs } from '@/lib/semtData';

function slugToName(slug) {
  return slug
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export async function generateStaticParams() {
  return semtSlugs.map(s => ({ slug: s }));
}

export async function generateMetadata({ params }) {
  const p = await params;
  const name = slugToName(p.slug);
  return {
    title: `${name} Korsan Taksi | 7/24 Uygun Fiyatlı - Hilay Taksi`,
    description: `${name} korsan taksi numarası. ${name} bölgesinde 7/24 güvenli, hızlı ve uygun fiyatlı korsan taksi hizmeti. Hemen arayın: +90 540 001 56 34`,
  };
}

export default async function SemtPage({ params }) {
  const p = await params;
  const name = slugToName(p.slug);

  return (
    <>
      <section className="page-hero">
        <div className="hero-bg"></div>
        <div className="container page-hero-content">
          <div className="section-tag">{name.toUpperCase()} KORSAN TAKSİ</div>
          <h1>{name}<br /><span className="highlight">Korsan Taksi Hizmeti</span></h1>
          <p>{name} bölgesinde 7/24 güvenli, hızlı ve uygun fiyatlı korsan taksi hizmeti. Dakikalar içinde kapınızda!</p>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container">
          <div className="cta-box">
            <h2>{name} Korsan Taksi Çağır</h2>
            <p>{name} bölgesinden İstanbul'un her noktasına güvenle ulaşın. 7/24 aktif hattımızdan hemen arayın.</p>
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
            <h2>{name} Korsan Taksi <span className="highlight">Avantajları</span></h2>
          </div>
          <div className="neden-biz-grid" style={{marginTop: '40px'}}>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">⚡</span>
              <h4>Hızlı Erişim</h4>
              <p>{name} bölgesinde dakikalar içinde kapınızdayız. Ortalama bekleme süresi 5-10 dakika.</p>
            </div>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">💰</span>
              <h4>Uygun Fiyat</h4>
              <p>{name} çıkışlı yolculuklarınızda taksimetreye göre çok daha uygun fiyatlar.</p>
            </div>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">🛡️</span>
              <h4>Güvenli Yolculuk</h4>
              <p>Sigortalı araçlar, belgeli sürücüler ve 7/24 müşteri desteği.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container">
          <div className="section-header">
            <h2>{name} <span className="highlight">Hizmetlerimiz</span></h2>
          </div>
          <div className="services-grid" style={{marginTop: '40px'}}>
            <div className="service-card">
              <div className="service-icon">✈️</div>
              <h3>{name} Havalimanı Transferi</h3>
              <p>{name} bölgesinden İstanbul ve Sabiha Gökçen havalimanlarına uygun fiyatlı transfer.</p>
              <a href="tel:+905400015634" className="service-link">Hemen Ara →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">🚕</div>
              <h3>{name} Şehir İçi Taksi</h3>
              <p>{name} bölgesinde hızlı ve ekonomik şehir içi taksi hizmeti.</p>
              <a href="tel:+905400015634" className="service-link">Hemen Ara →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">🌙</div>
              <h3>{name} Gece Transferi</h3>
              <p>Gece geç saatlerde {name} bölgesinden güvenle eve dönün.</p>
              <a href="tel:+905400015634" className="service-link">Hemen Ara →</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
