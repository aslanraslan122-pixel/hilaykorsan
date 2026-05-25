export const metadata = {
  title: 'İletişim | Hilay Korsan Taksi İstanbul - 7/24 Hizmetinizdeyiz',
  description: 'Hilay Korsan Taksi iletişim bilgileri. Telefon, WhatsApp ve konum. Rezervasyon için hemen arayın veya WhatsApp ile mesaj gönderin.',
};

export default function IletisimPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg"></div>
        <div className="container page-hero-content">
          <div className="section-tag">İLETİŞİM</div>
          <h1>7/24 <span className="highlight">Hizmetinizdeyiz</span></h1>
          <p>Rezervasyon için hemen arayın veya WhatsApp ile mesaj gönderin.</p>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-card main-contact">
              <div className="contact-icon">📞</div>
              <h3>7/24 Telefon</h3>
              <a href="tel:+905400015634" className="contact-value big-phone">+90 540 001 56 34</a>
              <p>Haftanın 7 günü, 24 saat hizmetinizdeyiz.</p>
              <a href="tel:+905400015634" className="btn btn-primary" style={{marginTop: '20px', width: '100%'}}>Hemen Ara</a>
            </div>
            
            <div className="contact-card">
              <div className="contact-icon green">💬</div>
              <h3>WhatsApp</h3>
              <a href="https://wa.me/905400015634" className="contact-value" style={{display: 'block', textDecoration: 'none', color: '#fff', fontSize: '20px', fontWeight: 'bold'}}>+90 540 001 56 34</a>
              <p>WhatsApp üzerinden hızlıca mesaj atın.</p>
              <a href="https://wa.me/905400015634" className="btn btn-whatsapp" style={{marginTop: '20px', width: '100%'}}>WhatsApp'tan Yaz</a>
            </div>

            <div className="contact-card">
              <div className="contact-icon orange">📍</div>
              <h3>Hizmet Bölgesi</h3>
              <span className="contact-value" style={{fontSize: '18px', color: '#fff', fontWeight: 'bold'}}>İstanbul Geneli</span>
              <p>İstanbul'un tüm ilçe ve semtlerine korsan taksi hizmeti veriyoruz.</p>
              <div className="area-tags" style={{marginTop: '20px'}}>
                <span>Kadıköy</span>
                <span>Beşiktaş</span>
                <span>Şişli</span>
                <span>Ataşehir</span>
                <span>Bakırköy</span>
                <span>+Tüm İlçeler</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
