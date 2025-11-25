import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";

// Metadata Khusus Halaman Ini
export const metadata: Metadata = {
  title: "Jasa Pembuatan Website Jogja | Laravel, Next.js & CodeIgniter",
  description: "Jasa bikin website di Jogja menggunakan teknologi modern. Spesialis CodeIgniter, Laravel, React, dan Next.js. Performa cepat & SEO Friendly.",
};

export default function WebDevPage() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-50 text-gray-900 font-sans selection:bg-indigo-100">
      
      {/* --- NAVBAR --- */}
      <Navbar />

      {/* --- HERO SECTION --- */}
      <header className="relative w-full bg-white overflow-hidden border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center text-center">
          <div className="inline-block px-3 py-1 mb-6 text-xs font-semibold tracking-wider text-indigo-600 uppercase bg-indigo-50 rounded-full border border-indigo-100">
            Web Development Division
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            Website Canggih dengan<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              Teknologi Masa Depan
            </span>
          </h1>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            Kami bukan sekadar "install template". Kami membangun aplikasi web menggunakan framework terbaik dunia untuk performa maksimal dan keamanan tinggi.
          </p>
          <div className="flex gap-4">
             <Link href="#paket" className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg">
                Lihat Harga
             </Link>
          </div>
        </div>
      </header>

      {/* --- TECH STACK (BRIGHT VERSION) --- */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Teknologi yang Kami Gunakan</h2>
            <p className="text-slate-500 mb-12">Framework standar industri global untuk menjamin kualitas kode.</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
                
                {/* NEXT.JS (Black/White) */}
                <div className="flex flex-col items-center gap-3 group cursor-default">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-md transition border border-slate-100">
                        <svg viewBox="0 0 180 180" className="w-10 h-10" fill="black"><path d="M90,0C40.29,0,0,40.29,0,90s40.29,90,90,90s90-40.29,90-90S139.71,0,90,0z M148.89,132.6l-65.8-84.99h-0.06v83.96 h-14.75V48.4h16.31l64.36,82.66h0.06V48.4h14.75V132.6H148.89z"/></svg>
                    </div>
                    <span className="text-sm font-bold text-slate-700">Next.js</span>
                </div>

                {/* REACT (Blue) */}
                <div className="flex flex-col items-center gap-3 group cursor-default">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-md transition border border-blue-100">
                         <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-10 h-10">
                            <circle cx="0" cy="0" r="2.05" fill="#61dafb"/>
                            <g stroke="#61dafb" strokeWidth="1" fill="none">
                            <ellipse rx="11" ry="4.2"/>
                            <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                            <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                            </g>
                        </svg>
                    </div>
                    <span className="text-sm font-bold text-slate-700">React</span>
                </div>

                {/* LARAVEL (Red) */}
                <div className="flex flex-col items-center gap-3 group cursor-default">
                    <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-md transition border border-red-100">
                        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="#FF2D20"><path d="M11.812 2.04a.43.43 0 0 1 .378 0c1.855.904 5.033 2.46 5.033 2.46a.43.43 0 0 1 .227.518c-.236.778-1.226 4.026-1.226 4.026a.43.43 0 0 1-.462.304L6.95 9.153l4.244 1.543.695-2.382 3.685 1.338c.27.1.413.398.334.676-.235.82-1.922 6.638-1.922 6.638a.43.43 0 0 1-.472.308l-7.07-1.075a.43.43 0 0 1-.346-.535l3.498-11.52a.43.43 0 0 1 .216-.275Z"/></svg>
                    </div>
                    <span className="text-sm font-bold text-slate-700">Laravel</span>
                </div>

                 {/* CODEIGNITER (Orange) */}
                 <div className="flex flex-col items-center gap-3 group cursor-default">
                    <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-md transition border border-orange-100">
                        <svg viewBox="0 0 512 512" className="w-10 h-10" fill="#EF4223"><path d="M226.5 47.4c-23.3 14.9-54.2 48.6-52.3 90.2 1.4 29.1 8 43.7 14.4 53.1 13.3 19.4 10.5 36.6 4.5 56.5-11.1 37-40 56.8-60.5 70.9-10.2 7-12.2 16.7-12.2 16.7s-4.1 16.1 13.6 21.8c23.3 7.5 51.7 6.8 72.1-11.1 23.6-20.8 21.3-56.3 19.2-77.8-2.7-26.6 11.6-37.7 25.5-43.6 18.9-8.1 36.8-4.8 47 6 8.9 9.4 12.7 22.5 11.1 41.6-2.5 29-19.4 49.2-33.4 65.9-20.5 24.5-39.2 47.2-36.8 86.6.4 7 1.4 14.2 3.3 21.1 6 22.7 29.4 31.5 51.3 30.2 26-1.6 47.4-14.1 61.7-36.1 14.9-23 14.8-51.5 10.5-67.5-7.8-29.1-29.6-39.8-24.4-69 3.2-17.8 14.1-26.4 17.9-29.2 24.1-18.1 31.8-47.2 22.5-68.4-7.5-17.2-23.5-26.4-44.2-35-17.8-7.4-35-14.6-45.3-31-12.8-20.6-4.3-43.4-1.6-49.6 3.3-7.5 1.9-16.3-3.6-22.6-5.6-6.3-14.6-8.1-22.1-4.3-31.6 16.1-43.8 39.9-52.2 56.2-3.2 6.2-5.2 12.6-6 18.4z"/></svg>
                    </div>
                    <span className="text-sm font-bold text-slate-700">CodeIgniter</span>
                </div>

                {/* NODE JS (Green) */}
                <div className="flex flex-col items-center gap-3 group cursor-default">
                    <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-md transition border border-green-100">
                         <svg viewBox="0 0 32 32" className="w-10 h-10" fill="#339933"><path d="M16 30l-14-8V8l14-8 14 8v14zM16 2.3l-12 7v13.4l12 7 12-7V9.3z"/><path d="M15 11h2v9h-2z"/></svg>
                    </div>
                    <span className="text-sm font-bold text-slate-700">Node.js</span>
                </div>

                 {/* TAILWIND (Cyan) */}
                 <div className="flex flex-col items-center gap-3 group cursor-default">
                    <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-md transition border border-cyan-100">
                        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="#06B6D4"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/></svg>
                    </div>
                    <span className="text-sm font-bold text-slate-700">Tailwind</span>
                </div>

            </div>
        </div>
      </section>

      {/* --- KENAPA HARUS KAMI (VS Wordpress Biasa) --- */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Mengapa Website Buatan Kami Lebih Unggul?</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center text-xl font-bold">⚡</div>
                    <div>
                        <h4 className="font-bold text-lg">Loading di Bawah 2 Detik</h4>
                        <p className="text-slate-600 text-sm">Kami menggunakan teknologi terbaru (Next.js). Website langsung terbuka instan tanpa loading lama.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center text-xl font-bold">🔒</div>
                    <div>
                        <h4 className="font-bold text-lg">Lebih Aman dari Hack</h4>
                        <p className="text-slate-600 text-sm">Tidak menggunakan plugin bajakan yang rawan virus. Kode ditulis bersih dan terstruktur dengan Laravel/CodeIgniter.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center text-xl font-bold">🔍</div>
                    <div>
                        <h4 className="font-bold text-lg">SEO Native Structure</h4>
                        <p className="text-slate-600 text-sm">Struktur H1, Meta Tags, dan Schema Markup sudah tertanam sejak baris kode pertama.</p>
                    </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 relative">
                {/* Ilustrasi Code */}
                <div className="absolute -top-4 -right-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">100 Performance Score</div>
                <pre className="text-xs font-mono bg-slate-800 text-green-400 p-4 rounded-lg overflow-hidden">
{`// Google Lighthouse Audit
{
  "performance": 100,
  "accessibility": 100,
  "best-practices": 100,
  "seo": 100
}
// Result: Top Ranking Potential`}
                </pre>
                <p className="mt-4 text-sm text-slate-500 italic text-center">
                    "Google lebih suka website yang kodenya bersih seperti ini."
                </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- PRICING PACKAGES --- */}
      <section id="paket" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-indigo-600 font-bold uppercase text-sm mb-3">Pilihan Paket</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Investasi Digital Aset</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Paket Landing Page */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-indigo-500 transition hover:shadow-lg">
              <h4 className="text-xl font-bold text-slate-900 mb-2">Landing Page</h4>
              <p className="text-sm text-slate-500 mb-6">Untuk promosi produk spesifik/iklan.</p>
              <div className="text-4xl font-bold text-slate-900 mb-6">900rb</div>
              <ul className="space-y-3 text-sm text-slate-600 mb-8">
                <li>✅ 1 Halaman Panjang</li>
                <li>✅ Desain Premium (Convert)</li>
                <li>✅ Tombol WA Rotator</li>
                <li>✅ Free Domain .com 1 Tahun</li>
                <li>✅ Hosting Super Cepat</li>
              </ul>
              <Link href="https://wa.me/6285600666157?text=Halo,%20saya%20mau%20bikin%20Landing%20Page" className="block w-full text-center py-3 border border-indigo-600 text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition">
                Pilih Ini
              </Link>
            </div>

            {/* Paket Company Profile */}
            <div className="bg-slate-900 text-white p-8 rounded-2xl border-2 border-indigo-500 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULER</div>
              <h4 className="text-xl font-bold mb-2">Company Profile</h4>
              <p className="text-sm text-slate-400 mb-6">Untuk kredibilitas bisnis & PT.</p>
              <div className="text-4xl font-bold text-white mb-6">2.5jt</div>
              <ul className="space-y-3 text-sm text-slate-300 mb-8">
                <li>✅ Hingga 5 Halaman</li>
                <li>✅ Fitur Blog/Berita</li>
                <li>✅ Integrasi Google Maps</li>
                <li>✅ <strong>Gratis Optimasi SEO Basic</strong></li>
                <li>✅ Email Bisnis (nama@pt.com)</li>
              </ul>
              <Link href="https://wa.me/6285600666157?text=Halo,%20saya%20mau%20bikin%20Company%20Profile" className="block w-full text-center py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition">
                Pilih Ini
              </Link>
            </div>

            {/* Paket Custom App */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-indigo-500 transition hover:shadow-lg">
              <h4 className="text-xl font-bold text-slate-900 mb-2">Custom Web App</h4>
              <p className="text-sm text-slate-500 mb-6">Sistem Kasir, Gudang, Sekolah, dll.</p>
              <div className="text-4xl font-bold text-slate-900 mb-6">Custom</div>
              <ul className="space-y-3 text-sm text-slate-600 mb-8">
                <li>✅ Menggunakan <strong>Laravel / CI 4</strong></li>
                <li>✅ Dashboard Admin Lengkap</li>
                <li>✅ Manajemen Database</li>
                <li>✅ Laporan PDF/Excel Otomatis</li>
                <li>✅ Maintenance & Support</li>
              </ul>
              <Link href="https://wa.me/6285600666157?text=Halo,%20saya%20mau%20konsultasi%20Sistem%20Custom%20Laravel" className="block w-full text-center py-3 border border-slate-300 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition">
                Konsultasi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="w-full py-8 border-t border-slate-200 bg-white text-center text-sm text-gray-500">
        <p className="font-bold text-indigo-900">SolusiTraffic Web Development</p>
        <p className="mt-1">Bagian dari ekosistem layanan SolusiTraffic Jogja</p>
      </footer>
    </main>
  );
}