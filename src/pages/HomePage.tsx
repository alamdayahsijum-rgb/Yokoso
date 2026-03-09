import { motion } from 'motion/react';
import { Users, Map, Home, TrendingUp, ArrowRight, FileText, MessageSquare, PieChart, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Total Penduduk', value: '3,452', icon: Users, color: 'bg-blue-500' },
  { label: 'Luas Wilayah', value: '12.5 km²', icon: Map, color: 'bg-emerald-500' },
  { label: 'RT / RW', value: '24 / 08', icon: Home, color: 'bg-orange-500' },
  { label: 'Anggaran Desa', value: 'Rp 1.2M', icon: TrendingUp, color: 'bg-indigo-500' },
];

const quickLinks = [
  { name: 'Layanan Surat', icon: FileText, path: '/layanan', desc: 'Ajukan SKU, Domisili, dll' },
  { name: 'Cek Status', icon: Info, path: '/status', desc: 'Pantau permohonan Anda' },
  { name: 'Pengaduan', icon: MessageSquare, path: '/pengaduan', desc: 'Sampaikan aspirasi Anda' },
  { name: 'Transparansi', icon: PieChart, path: '/transparansi', desc: 'Laporan dana desa' },
];

export default function HomePage() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000" 
            alt="Desa Landscape" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block px-4 py-1.5 bg-blue-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Selamat Datang di Portal Resmi
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Membangun Desa <span className="text-blue-500">Digital</span> Masa Depan
            </h1>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed">
              Akses layanan publik, transparansi anggaran, dan informasi terkini desa dalam satu genggaman. Cepat, mudah, dan transparan.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/layanan" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2">
                Mulai Layanan <ArrowRight size={20} />
              </Link>
              <Link to="/profil" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md rounded-xl font-bold transition-all border border-white/20">
                Profil Desa
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center gap-5"
            >
              <div className={`${stat.color} p-4 rounded-xl text-white`}>
                <stat.icon size={28} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sambutan Kades */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/3">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
                alt="Kepala Desa" 
                className="rounded-3xl shadow-2xl w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-2xl shadow-xl hidden lg:block">
                <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Kepala Desa</p>
                <h4 className="text-xl font-bold">H. Ahmad Subarjo</h4>
              </div>
            </div>
          </div>
          <div className="w-full md:w-2/3 space-y-6">
            <div className="inline-block p-3 bg-blue-100 text-blue-600 rounded-2xl">
              <MessageSquare size={24} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Sambutan Kepala Desa</h2>
            <p className="text-lg text-slate-600 italic leading-relaxed">
              "Assalamu'alaikum Wr. Wb. Selamat datang di portal resmi Desa Digital. Melalui website ini, kami berkomitmen untuk memberikan pelayanan yang lebih baik, transparan, dan akuntabel kepada seluruh warga. Teknologi adalah jembatan bagi kita untuk maju bersama."
            </p>
            <p className="text-slate-600">
              Kami terus berupaya melakukan inovasi di berbagai bidang, mulai dari administrasi kependudukan hingga pemberdayaan ekonomi masyarakat. Mari kita bersama-sama membangun desa yang mandiri dan sejahtera.
            </p>
            <div className="pt-4 border-t border-slate-200">
              <h4 className="font-bold text-slate-900">H. Ahmad Subarjo</h4>
              <p className="text-sm text-slate-500">Kepala Desa Digital Periode 2020-2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Layanan Cepat</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Akses berbagai kebutuhan administrasi dan informasi desa secara instan.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {quickLinks.map((link, i) => (
            <Link 
              key={i} 
              to={link.path}
              className="group bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="bg-slate-50 group-hover:bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 group-hover:text-white transition-colors mb-6">
                <link.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{link.name}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{link.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* News Preview */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Berita & Pengumuman</h2>
              <p className="text-slate-400">Ikuti perkembangan terbaru dan informasi penting dari desa.</p>
            </div>
            <Link to="/berita" className="text-blue-400 hover:text-blue-300 font-bold flex items-center gap-2 group">
              Lihat Semua Berita <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <motion.div 
                key={n}
                whileHover={{ y: -10 }}
                className="bg-slate-800/50 rounded-3xl overflow-hidden border border-slate-700/50"
              >
                <img 
                  src={`https://picsum.photos/seed/news${n}/800/500`} 
                  alt="News" 
                  className="w-full h-56 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-slate-400 mb-4">
                    <span className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded-md font-bold uppercase tracking-wider">Pembangunan</span>
                    <span>12 Mar 2024</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 line-clamp-2">Pembangunan Jembatan Desa Tahap II Selesai Tepat Waktu</h3>
                  <p className="text-slate-400 text-sm line-clamp-3 mb-6">
                    Pemerintah desa mengumumkan penyelesaian pembangunan jembatan penghubung antar dusun yang diharapkan dapat meningkatkan mobilitas warga...
                  </p>
                  <Link to="/berita" className="text-sm font-bold text-white hover:text-blue-400 transition-colors">Baca Selengkapnya</Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
