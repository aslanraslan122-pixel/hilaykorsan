export const metadata = {
  title: 'Fiyatlar | Hilay Korsan Taksi İstanbul',
  description: 'Hilay Korsan Taksi fiyat listesi. Havalimanı transferi, şehir içi ve şehirlerarası transfer için özel tekliflerimizi öğrenin.',
};

export default function FiyatlarPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg"></div>
        <div className="container page-hero-content">
          <div className="section-tag">FİYAT LİSTESİ</div>
          <h1>Uygun ve <span className="highlight">Şeffaf Fiyatlar</span></h1>
          <p>Sürpriz ücret yok, yolculuğunuzun fiyatını önceden öğrenin.</p>
        </div>
      </section>

      <section className="section bg-dark2">
        <div className="container">
          <div className="pricing-grid">
            <div className="price-card">
              <div className="price-header">
                <h3>Şehir İçi Transfer</h3>
              </div>
              <div className="price-amount">
                <span style={{fontSize: '28px', color: 'var(--primary)', fontWeight: '700'}}>Özel Teklif</span>
              </div>
              <ul className="price-features">
                <li>Hızlı Erişim (5-10 dk)</li>
                <li>Konforlu Araçlar</li>
                <li>7/24 Kesintisiz</li>
              </ul>
              <a href="tel:+905400015634" className="btn btn-outline" style={{width: '100%'}}>Fiyat Öğren</a>
            </div>
            
            <div className="price-card popular">
              <div className="popular-badge">EN ÇOK TERCİH EDİLEN</div>
              <div className="price-header">
                <h3>Havalimanı Transferi</h3>
              </div>
              <div className="price-amount">
                <span style={{fontSize: '28px', color: 'var(--primary)', fontWeight: '700'}}>Özel Teklif</span>
              </div>
              <ul className="price-features">
                <li>Geniş Bagaj Hacmi</li>
                <li>Karşılama Hizmeti</li>
                <li>Uçuş Takibi</li>
                <li>Lüks Araç Seçenekleri</li>
              </ul>
              <a href="tel:+905400015634" className="btn btn-primary" style={{width: '100%'}}>Hemen Ara</a>
            </div>

            <div className="price-card">
              <div className="price-header">
                <h3>Şehirlerarası Transfer</h3>
              </div>
              <div className="price-amount">
                <span style={{fontSize: '28px', color: 'var(--primary)', fontWeight: '700'}}>Özel Teklif</span>
              </div>
              <ul className="price-features">
                <li>VIP Konfor</li>
                <li>Özel Şoför</li>
                <li>İstediğiniz Saatte</li>
              </ul>
              <a href="https://wa.me/905400015634" className="btn btn-outline" style={{width: '100%'}}>Fiyat Alın</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
