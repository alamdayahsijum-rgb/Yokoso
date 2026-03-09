import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowRight, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { News } from '../types';

export default function NewsPage() {
  const [news, setNews] = useState<News[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/news')
      .then(res => res.json())
      .then(data => {
        setNews(data);
        setIsLoading(false);
      });
  }, []);

  // Dummy data if empty
  const displayNews = news.length > 0 ? news : [
    { id: 1, title: 'Pembangunan Jembatan Dusun A Selesai', content: 'Pemerintah desa mengumumkan penyelesaian...', date: '2024-03-12', image: 'https://picsum.photos/seed/n1/800/500', category: 'Pembangunan' },
    { id: 2, title: 'Pelatihan Digital Marketing UMKM Desa', content: 'Sebanyak 50 pelaku UMKM mengikuti pelatihan...', date: '2024-03-10', image: 'https://picsum.photos/seed/n2/800/500', category: 'Kegiatan' },
    { id: 3, title: 'Penyaluran BLT Dana Desa Tahap I', content: 'Penyaluran bantuan langsung tunai berjalan lancar...', date: '2024-03-08', image: 'https://picsum.photos/seed/n3/800/500', category: 'Ekonomi' },
    { id: 4, title: 'Lomba Kebersihan Antar RT', content: 'Dalam rangka menyambut HUT Desa ke-100...', date: '2024-03-05', image: 'https://picsum.photos/seed/n4/800/500', category: 'Kegiatan' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Berita & Pengumuman Desa</h1>
          <p className="text-slate-500 text-lg">Informasi terkini seputar kegiatan, pembangunan, dan kebijakan pemerintah desa.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari berita..." 
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500"
            />
          </div>
          <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {displayNews.map((item, i) => (
          <motion.article 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                  {item.category}
                </span>
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-2 text-slate-400 text-xs mb-4">
                <Calendar size={14} />
                <span>{new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h2>
              <p className="text-slate-500 text-sm line-clamp-3 mb-8 leading-relaxed">
                {item.content}
              </p>
              <Link 
                to={`/berita/${item.id}`} 
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors"
              >
                Baca Selengkapnya <ArrowRight size={16} />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-20 flex justify-center gap-2">
        {[1, 2, 3].map(p => (
          <button 
            key={p}
            className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${
              p === 1 ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-100'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
