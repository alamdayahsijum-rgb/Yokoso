import { motion } from 'motion/react';
import { History, Target, Users, Map as MapIcon, Landmark } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="space-y-24 pb-24">
      {/* Header */}
      <section className="bg-blue-600 py-24 text-white text-center">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Profil Desa Digital
          </motion.h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Mengenal lebih dekat sejarah, visi, misi, dan struktur pemerintahan desa kami.
          </p>
        </div>
      </section>

      {/* Sejarah */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-bold uppercase tracking-wider">
              <History size={18} /> Sejarah Desa
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Asal Usul & Perkembangan</h2>
            <p className="text-slate-600 leading-relaxed">
              Desa Digital didirikan pada tahun 1924, berawal dari sebuah pemukiman kecil di pinggiran sungai yang subur. Nama "Digital" sendiri merupakan singkatan dari "Dinamis, Gigih, dan Total" yang menjadi semangat para pendiri desa dalam membangun wilayah ini.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Seiring berjalannya waktu, desa ini berkembang menjadi pusat pertanian dan perdagangan lokal. Pada tahun 2020, desa ini terpilih sebagai desa percontohan transformasi digital nasional, yang mengubah seluruh sistem pelayanan menjadi berbasis teknologi.
            </p>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&q=80&w=1000" 
              alt="Sejarah Desa" 
              className="rounded-[40px] shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-[40px] shadow-xl border border-slate-100">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Visi</h3>
              <p className="text-xl text-slate-600 italic leading-relaxed">
                "Menjadi desa digital terdepan di Indonesia yang mandiri, sejahtera, dan transparan melalui inovasi teknologi dan pemberdayaan masyarakat."
              </p>
            </div>
            <div className="bg-white p-12 rounded-[40px] shadow-xl border border-slate-100">
              <div className="w-16 h-16 bg-emerald-600 text-white rounded-2xl flex items-center justify-center mb-8">
                <Landmark size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Misi</h3>
              <ul className="space-y-4 text-slate-600">
                <li className="flex gap-4">
                  <span className="font-bold text-emerald-600">01.</span>
                  <span>Meningkatkan kualitas pelayanan publik berbasis digital yang cepat dan transparan.</span>
                </li>
                <li className="flex gap-4">
                  <span className="font-bold text-emerald-600">02.</span>
                  <span>Mendorong kemandirian ekonomi desa melalui digitalisasi UMKM.</span>
                </li>
                <li className="flex gap-4">
                  <span className="font-bold text-emerald-600">03.</span>
                  <span>Mewujudkan tata kelola pemerintahan desa yang bersih dan akuntabel.</span>
                </li>
                <li className="flex gap-4">
                  <span className="font-bold text-emerald-600">04.</span>
                  <span>Meningkatkan kualitas SDM desa melalui literasi digital.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Struktur Organisasi</h2>
          <p className="text-slate-500">Pemerintah Desa Digital Periode 2020-2026</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: 'H. Ahmad Subarjo', role: 'Kepala Desa', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a' },
            { name: 'Siti Aminah', role: 'Sekretaris Desa', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2' },
            { name: 'Budi Santoso', role: 'KAUR Keuangan', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e' },
            { name: 'Lani Wijaya', role: 'KAUR Umum', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956' },
          ].map((person, i) => (
            <div key={i} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all">
              <img 
                src={`${person.img}?auto=format&fit=crop&q=80&w=400`} 
                alt={person.name} 
                className="w-full h-64 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="p-6 text-center">
                <h4 className="font-bold text-slate-900">{person.name}</h4>
                <p className="text-sm text-blue-600 font-medium">{person.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Peta Wilayah */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[40px] overflow-hidden p-8 md:p-16 text-white flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-bold uppercase tracking-wider">
              <MapIcon size={18} /> Peta Wilayah
            </div>
            <h2 className="text-3xl font-bold">Geografis Desa</h2>
            <p className="text-slate-400">
              Desa Digital memiliki luas wilayah 12.5 km² yang terbagi menjadi 4 Dusun, 8 RW, dan 24 RT. Berbatasan langsung dengan Sungai Sejahtera di sisi utara dan Hutan Lindung di sisi selatan.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                <p className="text-xs text-slate-500 uppercase font-bold mb-1">Utara</p>
                <p className="text-sm font-medium">Desa Sungai Indah</p>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                <p className="text-xs text-slate-500 uppercase font-bold mb-1">Selatan</p>
                <p className="text-sm font-medium">Kecamatan Bukit Baru</p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 h-80 bg-slate-800 rounded-3xl flex items-center justify-center border border-white/10">
            <p className="text-slate-500 italic">[ Integrasi Google Maps API ]</p>
          </div>
        </div>
      </section>
    </div>
  );
}
