const JsonLd = () => {
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "SolusiTraffic",
    "image": "https://username.github.io/solusitraffic/logo.png",
    "description": "Jasa SEO dan Optimasi Website terbaik di Jogja.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Contoh No. 123",
      "addressLocality": "Yogyakarta",
      "addressRegion": "DI Yogyakarta",
      "postalCode": "55183",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -7.79558,
      "longitude": 110.36949
    },
    "url": "https://username.github.io/solusitraffic",
    "telephone": "+628123456789", // Nomor WA Bisnis
    "priceRange": "$$"
  };

  return (
    <section>
      {/* Inject JSON-LD script directly into head */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />
    </section>
  );
};

export default JsonLd;