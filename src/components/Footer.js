import Link from 'next/link';

export default function Footer() {
  const istanbulDistricts = [
    {name: "Kadıköy", slug: "kadikoy"},
    {name: "Beşiktaş", slug: "besiktas"},
    {name: "Üsküdar", slug: "uskudar"},
    {name: "Fatih", slug: "fatih"},
    {name: "Beyoğlu", slug: "beyoglu"},
    {name: "Şişli", slug: "sisli"},
    {name: "Bakırköy", slug: "bakirkoy"},
    {name: "Ataşehir", slug: "atasehir"},
    {name: "Maltepe", slug: "maltepe"},
    {name: "Ümraniye", slug: "umraniye"},
    {name: "Pendik", slug: "pendik"},
    {name: "Kartal", slug: "kartal"},
    {name: "Tuzla", slug: "tuzla"},
    {name: "Beykoz", slug: "beykoz"},
    {name: "Sarıyer", slug: "sariyer"},
    {name: "Bahçelievler", slug: "bahcelievler"},
    {name: "Bağcılar", slug: "bagcilar"},
    {name: "Avcılar", slug: "avcilar"},
    {name: "Esenyurt", slug: "esenyurt"},
    {name: "Beylikdüzü", slug: "beylikduzu"},
    {name: "Başakşehir", slug: "basaksehir"},
    {name: "Küçükçekmece", slug: "kucukcekmece"},
    {name: "Zeytinburnu", slug: "zeytinburnu"},
    {name: "Eyüpsultan", slug: "eyupsultan"},
    {name: "Kağıthane", slug: "kagithane"},
    {name: "Sultanbeyli", slug: "sultanbeyli"},
    {name: "Sancaktepe", slug: "sancaktepe"},
    {name: "Çekmeköy", slug: "cekmekoy"},
    {name: "Sultangazi", slug: "sultangazi"},
    {name: "Gaziosmanpaşa", slug: "gaziosmanpasa"},
    {name: "Güngören", slug: "gungoren"},
    {name: "Esenler", slug: "esenler"},
    {name: "Bayrampaşa", slug: "bayrampasa"},
    {name: "Büyükçekmece", slug: "buyukcekmece"},
    {name: "Arnavutköy", slug: "arnavutkoy"},
    {name: "Çatalca", slug: "catalca"},
    {name: "Silivri", slug: "silivri"},
    {name: "Şile", slug: "sile"},
    {name: "Adalar", slug: "adalar"}
  ];

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link href="/" className="logo">
            <img src="/logo.png" alt="Hilay Korsan Taksi Logo" style={{ height: '40px', width: '40px', objectFit: 'cover', borderRadius: '50%' }} />
            <span className="logo-text">hilay<span style={{color: 'var(--primary)'}}>korsan</span></span>
          </Link>
          <p style={{marginTop: '15px', color: 'var(--gray)', lineHeight: '1.7'}}>İstanbul'un tüm ilçe ve semtlerinde 7/24 güvenilir, hızlı ve uygun fiyatlı korsan taksi hizmeti.</p>
        </div>
        <div className="footer-links">
          <h4>Hızlı Linkler</h4>
          <Link href="/">Anasayfa</Link>
          <Link href="/hizmetler">Hizmetler</Link>
          <Link href="/hakkimizda">Hakkımızda</Link>
          <Link href="/iletisim">İletişim</Link>
        </div>
        <div className="footer-links">
          <h4>Hizmetlerimiz</h4>
          <Link href="/hizmetler">Havalimanı Transferi</Link>
          <Link href="/hizmetler">Şehir İçi Taksi</Link>
          <Link href="/hizmetler">Şehirlerarası Transfer</Link>
          <Link href="/hizmetler">VIP Transfer</Link>
          <Link href="/hizmetler">Gece Transferi</Link>
        </div>
        <div className="footer-contact">
          <h4>İletişim</h4>
          <a href="tel:+905400015634">+90 540 001 56 34</a>
          <a href="https://wa.me/905400015634">WhatsApp</a>
          <p style={{marginTop: '10px', color: 'var(--gray)'}}>İstanbul, Türkiye</p>
          <p style={{color: 'var(--primary)', fontWeight: '600'}}>7/24 Aktif Hizmet</p>
        </div>
      </div>

      <div className="footer-ilceler">
        <div className="container">
          <h4 className="footer-ilceler-title">İstanbul Korsan Taksi Hizmet Bölgeleri</h4>
          <div className="ilceler-tags">
            {istanbulDistricts.map(d => (
              <Link href={`/istanbul/${d.slug}`} key={d.slug} className="ilce-tag">
                {d.name} Korsan Taksi
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2025-2026 Hilay Korsan Taksi İstanbul. Tüm hakları saklıdır.</p>
          <div className="footer-bottom-links">
            <a href="#">Gizlilik Politikası</a>
            <span>|</span>
            <a href="#">Kullanım Koşulları</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
