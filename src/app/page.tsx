import JsonLd from "../components/JsonLd";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-50 text-gray-900 font-sans selection:bg-blue-100">
      <JsonLd />

      {/* --- NAVBAR --- */}
      <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="text-xl font-bold text-blue-900 tracking-tight">
            SOLUSI<span className="text-blue-600">TRAFFIC</span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
            <Link href="#layanan" className="hover:text-blue-600 transition">Layanan</Link>
            <Link href="#keunggulan" className="hover:text-blue-600 transition">Keunggulan</Link>
            <Link href="#harga" className="hover:text-blue-600 transition">Harga</Link>
            <Link href="#faq" className="hover:text-blue-600 transition">FAQ</Link>
          </div>
          <Link 
            href="https://wa.me/6285600666157?text=Halo%20SolusiTraffic,%20saya%20mau%20konsultasi%20SEO"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition shadow-md"
          >
            Hubungi Kami
          </Link>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative w-full bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 flex flex-col-reverse md:flex-row items-center gap-12">
          
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left z-10">
            <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 rounded-full border border-blue-100">
              Jasa SEO Terbaik di Jogja
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              Bisnis Lokal Anda <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Wajib Muncul Paling Atas
              </span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
              Jangan biarkan pelanggan lari ke kompetitor hanya karena nama bisnis Anda tidak muncul di Google Maps. Kami bantu optimasi dengan strategi berbasis data.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link 
                href="https://wa.me/6285600666157?text=Halo,%20saya%20tertarik%20audit%20gratis"
                className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg hover:shadow-blue-500/30 flex items-center justify-center gap-2"
              >
                <span>Audit Gratis Sekarang</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </Link>
              <Link href="#layanan" className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold text-lg hover:bg-slate-50 transition">
                Pelajari Dulu
              </Link>
            </div>
          </div>

          {/* Image Illustration */}
          <div className="flex-1 w-full relative">
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            
            <img 
              src="/banner.svg" 
              alt="Ilustrasi SEO Dashboard" 
              className="relative rounded-2xl shadow-2xl border border-gray-100 w-full transform rotate-1 hover:rotate-0 transition duration-500 bg-white"
            />
          </div>
        </div>
      </header>

      {/* --- PROBLEM SECTION --- */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">Apakah Bisnis Anda Mengalami Ini?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Sepi Pengunjung", desc: "Toko fisik sepi padahal lokasi strategis, kalah sama kompetitor online." },
              { title: "Review Jelek", desc: "Rating Google Maps rendah atau banyak komentar negatif yang tidak tertangani." },
              { title: "Website Tenggelam", desc: "Punya website tapi tidak ada di halaman 1 Google saat dicari pelanggan." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition">
                <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">!</div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="layanan" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-3">Layanan Kami</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Strategi Dominasi Digital</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group p-8 bg-white border border-slate-200 rounded-2xl hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 transition duration-300">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition duration-300">
                <svg className="w-7 h-7 text-blue-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <h4 className="text-xl font-bold mb-3">Google Maps Optimization</h4>
              <p className="text-slate-600 mb-4">Dominasi pencarian "Terdekat" dan "Murah" di area Jogja. Kami optimasi foto, kategori, dan ulasan.</p>
            </div>

            {/* Card 2 */}
            <div className="group p-8 bg-white border border-slate-200 rounded-2xl hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 transition duration-300">
              <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition duration-300">
                <svg className="w-7 h-7 text-indigo-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
              </div>
              <h4 className="text-xl font-bold mb-3">Technical SEO & Audit</h4>
              <p className="text-slate-600 mb-4">Website lambat tidak akan ranking. Kami perbaiki struktur kode (Schema Markup) website Anda.</p>
            </div>

            {/* Card 3 */}
            <div className="group p-8 bg-white border border-slate-200 rounded-2xl hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 transition duration-300">
              <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition duration-300">
                <svg className="w-7 h-7 text-emerald-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
              </div>
              <h4 className="text-xl font-bold mb-3">Analisa Kompetitor</h4>
              <p className="text-slate-600 mb-4">Curi strategi kompetitor Anda. Kami riset kata kunci apa yang mereka gunakan.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHY US --- */}
      <section id="keunggulan" className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Mengapa SolusiTraffic Berbeda?</h2>
            <p className="text-slate-300 mb-6 text-lg">
              Kebanyakan agensi hanya "memposting gambar". Kami berbeda. Sebagai lulusan Informatika, kami bekerja dengan <strong className="text-blue-400">Logika Algoritma & Data</strong>.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm">1</span>
                <span>Pendekatan White-Hat (Aman & Permanen)</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm">2</span>
                <span>Berbasis Data & Analisa Kompetitor</span>
              </li>
            </ul>
          </div>
          <div className="flex-1">
            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
               <code className="text-green-400 text-sm font-mono block mb-2">// Kode Optimasi Kami</code>
               <pre className="text-xs md:text-sm text-slate-300 font-mono overflow-x-auto">
{`{
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "name": "Kopi Enak Jogja",
  "hasMap": "http://google...",
  "openingHours": "Mo-Su 08:00-23:00"
}`}
               </pre>
            </div>
          </div>
        </div>
      </section>
      
      {/* --- TESTIMONIALS SECTION --- */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Kata Partner Kami</h2>
            <p className="text-slate-500 mt-2">Bisnis di Jogja yang sudah merasakan optimasi data.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimoni 1 */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 italic text-slate-600">
              "Awalnya maps saya sepi banget. Setelah dibenerin kategorinya sama mas-nya, sekarang tiap hari ada aja yang nelpon nanya lokasi."
              <div className="mt-4 flex items-center gap-3 not-italic">
                <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center font-bold text-blue-800">B</div>
                <div>
                  <div className="font-bold text-slate-900">Budi Santoso</div>
                  <div className="text-xs text-slate-500">Owner Warmindo, Seturan</div>
                </div>
              </div>
            </div>
             {/* Testimoni 2 */}
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 italic text-slate-600">
              "Jujur saya gak ngerti teknis website. Taunya beres, dan beneran loading web saya jadi kenceng banget pas dibuka di HP."
              <div className="mt-4 flex items-center gap-3 not-italic">
                <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center font-bold text-purple-800">S</div>
                <div>
                  <div className="font-bold text-slate-900">Sari Wulandari</div>
                  <div className="text-xs text-slate-500">MUA Jogja</div>
                </div>
              </div>
            </div>
             {/* Testimoni 3 */}
             <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 italic text-slate-600">
              "Senengnya tuh dijelasin pake data, bukan cuma janji manis. Kelihatan mana yang naik, mana yang perlu diperbaiki."
              <div className="mt-4 flex items-center gap-3 not-italic">
                <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center font-bold text-green-800">A</div>
                <div>
                  <div className="font-bold text-slate-900">Agus Pratama</div>
                  <div className="text-xs text-slate-500">Rental Motor, Stasiun Tugu</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- NEW: PRICING SECTION --- */}
      <section id="harga" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-600 font-bold uppercase text-sm mb-3">Investasi Terbaik</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Pilih Paket Sesuai Kebutuhan</h3>
            <p className="text-slate-500 mt-4">Harga transparan, tanpa biaya tersembunyi.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Starter Plan */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <h4 className="text-xl font-bold text-slate-900 mb-2">Paket Rintisan</h4>
              <p className="text-sm text-slate-500 mb-6">Cocok untuk UMKM baru.</p>
              <div className="text-4xl font-bold text-slate-900 mb-6">500rb <span className="text-base font-normal text-slate-400">/bulan</span></div>
              <ul className="space-y-4 mb-8 text-sm text-slate-600">
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Verifikasi Google Maps</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Optimasi Foto & Kategori</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Balas Review Dasar</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Laporan Bulanan Simple</li>
              </ul>
              <Link href="https://wa.me/6285600666157?text=Halo,%20saya%20mau%20ambil%20Paket%20Rintisan" className="block w-full text-center py-3 border border-blue-600 text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition">
                Pilih Paket
              </Link>
            </div>

            {/* Pro Plan (Highlighted) */}
            <div className="relative bg-white p-8 rounded-2xl border-2 border-blue-600 shadow-xl scale-105 z-10">
              <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">BEST SELLER</div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Paket Percepatan</h4>
              <p className="text-sm text-slate-500 mb-6">Untuk bisnis yang ingin ramai.</p>
              <div className="text-4xl font-bold text-blue-600 mb-6">1.5jt <span className="text-base font-normal text-slate-400">/bulan</span></div>
              <ul className="space-y-4 mb-8 text-sm text-slate-600">
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> <strong>Semua fitur Rintisan</strong></li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Riset Keyword Kompetitor</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Strategi Review Bintang 5</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Update Post Mingguan</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Landing Page Sederhana</li>
              </ul>
              <Link href="https://wa.me/6285600666157?text=Halo,%20saya%20mau%20ambil%20Paket%20Percepatan" className="block w-full text-center py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg">
                Pilih Paket Ini
              </Link>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <h4 className="text-xl font-bold text-slate-900 mb-2">Paket Dominasi</h4>
              <p className="text-sm text-slate-500 mb-6">Full stack SEO Website & Maps.</p>
              <div className="text-4xl font-bold text-slate-900 mb-6">3jt+ <span className="text-base font-normal text-slate-400">/project</span></div>
              <ul className="space-y-4 mb-8 text-sm text-slate-600">
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> <strong>Prioritas Support</strong></li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Audit Website Full (Technical)</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Pembuatan Artikel SEO</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Schema Markup Custom</li>
              </ul>
              <Link href="https://wa.me/6285600666157?text=Halo,%20saya%20butuh%20Paket%20Dominasi%20Custom" className="block w-full text-center py-3 border border-slate-300 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition">
                Konsultasi Dulu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --- NEW: FAQ SECTION --- */}
      <section id="faq" className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Pertanyaan Umum (FAQ)</h2>
            <p className="text-slate-500 mt-2">Hal yang sering ditanyakan klien kami.</p>
          </div>
          
          <div className="space-y-4">
            {/* FAQ Item 1 */}
            <details className="group border border-slate-200 rounded-xl bg-slate-50 open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-lg text-slate-800 list-none">
                Berapa lama sampai terlihat hasilnya?
                <span className="transition group-open:rotate-180">
                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="text-slate-600 px-6 pb-6 leading-relaxed">
                Untuk Google Maps, biasanya perubahan terlihat dalam <strong>2-4 minggu</strong> setelah optimasi penuh. Untuk Website SEO, butuh waktu 3-6 bulan karena algoritma Google butuh waktu untuk menilai konten.
              </div>
            </details>

            {/* FAQ Item 2 */}
            <details className="group border border-slate-200 rounded-xl bg-slate-50 open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-lg text-slate-800 list-none">
                Apakah cara ini aman?
                <span className="transition group-open:rotate-180">
                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="text-slate-600 px-6 pb-6 leading-relaxed">
                <strong>Sangat aman.</strong> Kami menggunakan metode <em>White Hat SEO</em> yang mematuhi pedoman Google. Kami tidak menggunakan bot review palsu yang berisiko membuat bisnis Anda di-banned.
              </div>
            </details>

            {/* FAQ Item 3 */}
            <details className="group border border-slate-200 rounded-xl bg-slate-50 open:bg-white open:shadow-md transition-all duration-300">
              <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-lg text-slate-800 list-none">
                Saya belum punya website, apakah bisa?
                <span className="transition group-open:rotate-180">
                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="text-slate-600 px-6 pb-6 leading-relaxed">
                Bisa! Anda bisa mulai dengan Paket Rintisan atau Percepatan yang fokus pada **Google Maps**. Itu aset digital terpenting untuk bisnis lokal. Kami juga bisa bantu buatkan Landing Page sederhana jika dibutuhkan.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Siap Membanjiri Bisnis Anda dengan Pelanggan?</h2>
          <p className="text-blue-100 text-lg mb-10">
            Konsultasi awal gratis. Kami akan cek potensi lokasi bisnis Anda di Google Maps saat ini juga.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="https://wa.me/6285600666157?text=Halo%20SolusiTraffic,%20bisa%20bantu%20cek%20Google%20Maps%20saya?" 
              className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-4 rounded-full font-bold text-lg shadow-xl transition transform hover:scale-105"
            >
              Chat WhatsApp Sekarang
            </Link>
          </div>
          <p className="mt-6 text-sm text-blue-200 opacity-80">
            Lokasi: Kasihan, Bantul, Yogyakarta
          </p>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-white pt-16 pb-8 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-xl font-bold text-blue-900 mb-4">SOLUSI<span className="text-blue-600">TRAFFIC</span></h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                Partner digital marketing terpercaya di Jogja. Spesialis optimasi pencarian lokal dan pengembangan website performa tinggi.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Layanan</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><Link href="#" className="hover:text-blue-600">Google Maps SEO</Link></li>
                <li><Link href="#" className="hover:text-blue-600">Website Audit</Link></li>
                <li><Link href="#" className="hover:text-blue-600">Content Writing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Kontak</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li>Kasihan, Bantul</li>
                <li>DI Yogyakarta, 55183</li>
                <li className="font-semibold text-blue-600 mt-2">+62 856 0066 6157</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-100 pt-8 text-center text-sm text-slate-400">
            © {new Date().getFullYear()} SolusiTraffic. All rights reserved.
          </div>
        </div>
      </footer>
      {/* --- FLOATING WHATSAPP BUTTON --- */}
      <Link
        href="https://wa.me/6285600666157?text=Halo%20SolusiTraffic,%20saya%20tertarik%20jasa%20SEO"
        target="_blank"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center animate-bounce-slow"
        aria-label="Chat WhatsApp"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </Link>
    </main>
  );
}