export const metadata = {
  title: 'Hizmetlerimiz | Hilay Korsan Taksi İstanbul',
  description: 'Havalimanı transferi, şehir içi taksi, şehirlerarası transfer, VIP transfer, gece transferi ve grup transferi hizmetlerimiz.',
};

export default function HizmetlerPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg"></div>
        <div className="container page-hero-content">
          <div className="section-tag">HİZMETLERİMİZ</div>
          <h1>Her İhtiyacınıza Uygun<br /><span className="highlight">Premium Transfer Çözümleri</span></h1>
          <p>Şehir içinden şehirlerarası transfere, havalimanından özel etkinliklere kadar geniş hizmet yelpazemizle her zaman yanınızdayız.</p>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">✈️</div>
              <h3>Havalimanı Transferi</h3>
              <p>İstanbul Havalimanı ve Sabiha Gökçen Havalimanı başta olmak üzere, tüm Türkiye havalimanlarına uygun fiyatlı, konforlu transfer hizmeti. Uçuş takibi, karşılama ve bagaj yardımı dahil.</p>
              <a href="tel:+905400015634" className="service-link">Rezervasyon Yap →</a>
            </div>
            <div className="service-card popular-service">
              <div className="popular-badge">En Çok Tercih</div>
              <div className="service-icon">🚕</div>
              <h3>Şehir İçi Transfer</h3>
              <p>Bölgenizdeki her noktaya hızlı, güvenli ve hesaplı şehir içi taksi hizmeti. 5-10 dakika içinde kapınızda oluyoruz.</p>
              <a href="tel:+905400015634" className="service-link">Rezervasyon Yap →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">🛣️</div>
              <h3>Şehirlerarası Transfer</h3>
              <p>Türkiye'nin her iline güvenli ve konforlu şehirlerarası yolculuk. Deneyimli sürücüler, mola imkanı ve sigortalı araçlar.</p>
              <a href="tel:+905400015634" className="service-link">Rezervasyon Yap →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">👔</div>
              <h3>VIP & Özel Transfer</h3>
              <p>Düğün, nişan, iş toplantısı gibi özel günleriniz için lüks araç ve özel sürücü hizmeti. Premium konfor, profesyonel yaklaşım.</p>
              <a href="tel:+905400015634" className="service-link">Rezervasyon Yap →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">🌙</div>
              <h3>Gece Transferi</h3>
              <p>Gece geç saatlerde güvenle eve dönmek için 7/24 aktif gece taksi hizmetimiz. Güvenliğiniz bizim için her şeyden önemli.</p>
              <a href="tel:+905400015634" className="service-link">Rezervasyon Yap →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">👥</div>
              <h3>Grup Transferi</h3>
              <p>Aile, arkadaş grupları ve kurumsal yolculuklar için geniş araç kapasitesi. 8+ kişiye kadar konforlu ulaşım.</p>
              <a href="tel:+905400015634" className="service-link">Rezervasyon Yap →</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
