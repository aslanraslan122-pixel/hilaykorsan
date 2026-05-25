import './globals.css'
import Script from 'next/script'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = {
  title: "İSTANBUL'UN EN UYGUN FİYATLI KORSAN TAKSİ | 7/24 Hilay Korsan Taksi",
  description: "İstanbul'un en uygun fiyatlı korsan taksi hizmeti. Hilay korsan taksi ile İstanbul'un tüm ilçe ve semtlerinde 7/24 güvenli, hızlı ve ekonomik transfer. Havalimanı transferi, şehir içi transfer. ✓ Dakik ✓ Sigortalı ✓ Uygun Fiyat. Hemen ara!",
  keywords: "istanbul korsan taksi, hilay korsan taksi, korsan taksi istanbul, kadıköy korsan taksi, beşiktaş korsan taksi, üsküdar korsan taksi, bakırköy korsan taksi, ataşehir korsan taksi, pendik korsan taksi, maltepe korsan taksi, şişli korsan taksi, beyoğlu korsan taksi, fatih korsan taksi, ucuz taksi istanbul, 7/24 taksi, havalimanı transfer istanbul, gece taksi istanbul",
  openGraph: {
    title: "İSTANBUL'UN EN UYGUN FİYATLI KORSAN TAKSİ | 7/24 Hizmet",
    description: "İstanbul'un tüm ilçelerinde 7/24 güvenli ve en uygun fiyatlı korsan taksi. Havalimanı, şehir içi ve şehirlerarası transfer hizmeti.",
    url: "https://hilaykorsan.com.tr/",
    siteName: "Hilay Korsan Taksi",
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hilay Korsan Taksi İstanbul | 7/24 Transfer",
    description: "İstanbul'da 7/24 korsan taksi ve transfer hizmeti. Tüm ilçe ve semtlerde uygun fiyat, güvenli yolculuk.",
  },
  authors: [{ name: "Hilay Korsan Taksi" }],
  alternates: {
    canonical: "https://hilaykorsan.com.tr/",
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <head>
        <link rel="icon" type="image/webp" href="/logo.webp" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive" dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P7V6XZ3P');`
        }} />
        
        {/* Google tag (gtag.js) */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=AW-18061905659" strategy="afterInteractive" />
        <Script id="gtag-script" strategy="afterInteractive" dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18061905659');
          `
        }} />
        
        <Script id="schema-taxi" type="application/ld+json" strategy="beforeInteractive" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TaxiService",
            "name": "Hilay Korsan Taksi",
            "alternateName": "Hilay Taksi",
            "description": "İstanbul'un tüm ilçe ve semtlerinde 7/24 uygun fiyatlı korsan taksi ve transfer hizmeti. Havalimanı, şehir içi ve şehirlerarası transfer.",
            "telephone": "+905400015634",
            "priceRange": "₺₺",
            "openingHours": "Mo-Su 00:00-24:00",
            "availableLanguage": "Turkish",
            "areaServed": [
              {"@type": "Place", "name": "İstanbul"},
              {"@type": "Place", "name": "Türkiye"}
            ],
            "serviceType": ["Havalimanı Transferi", "Şehir İçi Taksi", "Şehirlerarası Transfer", "VIP Transfer"],
            "url": "https://hilaykorsan.com.tr",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+905400015634",
              "contactType": "customer service",
              "availableLanguage": "Turkish",
              "hoursAvailable": "Mo-Su 00:00-24:00"
            }
          })
        }} />
        
        <Script id="schema-faq" type="application/ld+json" strategy="beforeInteractive" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "İstanbul korsan taksi fiyatları ne kadar?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "İstanbul genelinde en uygun ve ekonomik fiyatlarla hizmet veriyoruz. Şehir içi, havalimanı ve şehirlerarası transferleriniz için net fiyat bilgisi almak üzere +90 540 001 56 34 numaralı hattımızı hemen arayabilirsiniz."
                }
              },
              {
                "@type": "Question",
                "name": "Korsan taksi 7/24 hizmet veriyor mu?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Evet, haftanın 7 günü 24 saat kesintisiz hizmet veriyoruz. Gece geç saatlerde de güvenle bizi arayabilirsiniz."
                }
              },
              {
                "@type": "Question",
                "name": "Havalimanı transferi için nasıl rezervasyon yapabilirim?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "+90 540 001 56 34 numaralı hattımızı arayarak veya WhatsApp üzerinden mesaj atarak kolayca rezervasyon yaptırabilirsiniz."
                }
              }
            ]
          })
        }} />
        {/* Google Tag Manager (noscript) */}
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-P7V6XZ3P" height="0" width="0" style={{display: 'none', visibility: 'hidden'}}></iframe></noscript>
        
        <Header />
        <main style={{ minHeight: '100vh' }}>{children}</main>
        <Footer />
        <a href="tel:+905400015634" className="float-call" style={{fontSize: '24px', textDecoration: 'none'}}>📞</a>
        <a href="https://wa.me/905400015634" className="float-whatsapp" style={{fontSize: '24px', textDecoration: 'none'}}>💬</a>
      </body>
    </html>
  );
}
