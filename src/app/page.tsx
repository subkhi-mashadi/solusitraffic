import JsonLd from "../components/JsonLd";
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-white text-gray-900">
      <JsonLd /> {/* Memasang Schema Markup */}

      {/* HERO SECTION */}
      <header className="w-full max-w-4xl text-center py-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-blue-900">
          Jasa SEO Website & Google Maps <span className="text-blue-600">Terbaik di Jogja</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          SolusiTraffic membantu bisnis Anda tampil di halaman 1 Google tanpa trik curang.
        </p>
        <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition">
          Konsultasi Gratis
        </button>
      </header>

      {/* SERVICE SECTION (Keyword Density Area) */}
      <section className="w-full max-w-4xl py-10">
        <h2 className="text-3xl font-bold mb-6 border-b pb-2">Layanan Optimasi Kami</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 border rounded-lg shadow-sm">
            <h3 className="text-xl font-bold mb-2">Local SEO (Google Maps)</h3>
            <p>Optimasi Google Bisnisku agar muncul di pencarian "Terdekat" dan "Murah" di area Yogyakarta.</p>
          </div>
          <div className="p-6 border rounded-lg shadow-sm">
            <h3 className="text-xl font-bold mb-2">Audit Website Teknikal</h3>
            <p>Memperbaiki struktur kode website agar mudah dibaca oleh robot Google (Indexing & Crawling).</p>
          </div>
        </div>
      </section>

      {/* FOOTER (NAP Consistency) */}
      <footer className="w-full mt-20 py-8 border-t text-center text-sm text-gray-500">
        <p className="font-bold">SolusiTraffic Jogja</p>
        <p>Kasihan, Bantul, Yogyakarta</p>
        <p>WA: 0812-XXXX-XXXX</p>
      </footer>
    </main>
  );
}

