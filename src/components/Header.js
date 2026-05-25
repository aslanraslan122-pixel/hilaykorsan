'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <Link href="/" className="logo">
          <img src="/logo.webp" alt="Hilay Korsan Taksi Logo" style={{ height: '40px', width: '40px', objectFit: 'cover', borderRadius: '50%' }} />
          <span className="logo-text">hilay<span style={{color: 'var(--primary)'}}>korsan</span></span>
        </Link>
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <Link href="/" onClick={() => setMenuOpen(false)}>Anasayfa</Link>
          <Link href="/hizmetler" onClick={() => setMenuOpen(false)}>Hizmetler</Link>
          <Link href="/hakkimizda" onClick={() => setMenuOpen(false)}>Hakkımızda</Link>
          <Link href="/iletisim" onClick={() => setMenuOpen(false)}>İletişim</Link>
        </nav>
        <a href="tel:+905400015634" className="btn btn-primary header-btn">
          📞 Hemen Ara
        </a>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menü">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
