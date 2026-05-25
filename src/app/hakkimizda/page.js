export const metadata = {
  title: 'Hakkımızda | Hilay Korsan Taksi İstanbul',
  description: '2015 yılından bu yana İstanbul genelinde güvenilir, hızlı ve uygun fiyatlı korsan taksi hizmeti sunan Hilay Korsan Taksi hakkında bilgi edinin.',
};

export default function HakkimizdaPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg"></div>
        <div className="container page-hero-content">
          <div className="section-tag">HAKKIMIZDA</div>
          <h1>Güvenilir & Profesyonel<br /><span className="highlight">Hilay Korsan Taksi</span></h1>
          <p>2015 yılından bu yana binlerce yolcuya güvenli ve konforlu transfer hizmeti sunuyoruz.</p>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <div className="section-tag">HİKAYEMİZ</div>
              <h2>Biz Kimiz?</h2>
              <p>2015 yılında kurulan firmamız, bölgemizde güvenilir taksi ve transfer hizmetinin sembolü haline gelmiştir. Müşteri memnuniyetini her şeyin önünde tutan anlayışımızla, binlerce yolcuya güvenli ve konforlu yolculuk deneyimi yaşattık.</p>
              <p>Tüm sürücülerimiz psikoteknik belgesi sahibidir ve düzenli eğitimlerden geçmektedir. Araçlarımız periyodik bakımdan geçmekte, tam kasko ve trafik sigortasına sahip bulunmaktadır.</p>
            </div>
            <div className="about-stats">
              <div className="about-stat-card">
                <strong>10<span className="highlight">+</span></strong>
                <span>YILLIK DENEYİM</span>
              </div>
              <div className="about-stat-card">
                <strong>500<span className="highlight">+</span></strong>
                <span>MUTLU YOLCU</span>
              </div>
              <div className="about-stat-card">
                <strong>39</strong>
                <span>İLÇE HİZMETİ</span>
              </div>
              <div className="about-stat-card">
                <strong>7/24</strong>
                <span>KESİNTİSİZ</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-dark2">
        <div className="container">
          <div className="section-header">
            <h2>Neden <span className="highlight">Bizi Seçmelisiniz?</span></h2>
          </div>
          <div className="neden-biz-grid" style={{marginTop: '40px'}}>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">👨‍✈️</span>
              <h4>Profesyonel Sürücüler</h4>
              <p>Tüm sürücülerimiz psikoteknik belgeli, tecrübeli ve eğitimli profesyonellerdir.</p>
            </div>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">🛡️</span>
              <h4>Sigortalı Araçlar</h4>
              <p>Filomuzdaki tüm araçlar tam kasko ve trafik sigortasına sahiptir.</p>
            </div>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">💰</span>
              <h4>Şeffaf Fiyatlandırma</h4>
              <p>Sürpriz ücret yok, yolculuk başlamadan önce net fiyatınızı öğrenin.</p>
            </div>
            <div className="neden-biz-card">
              <span className="neden-biz-icon">📞</span>
              <h4>7/24 Kesintisiz Destek</h4>
              <p>Gece gündüz demeden her an yanınızdayız. Hemen arayın!</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
