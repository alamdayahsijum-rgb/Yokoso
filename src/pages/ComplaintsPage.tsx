import React, { useState } from 'react';
import { MessageSquare, Send, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function ComplaintsPage() {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Infrastruktur',
    description: '',
    image: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch('https://formspree.io/f/mjgagedo', {
        method: 'POST',
        headers: { 
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData),
      });
      setIsSuccess(true);
      setFormData({ name: '', category: 'Infrastruktur', description: '', image: '' });
    } catch (error) {
      alert('Gagal mengirim laporan');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Pengaduan Masyarakat</h1>
            <p className="text-slate-500 text-lg">
              Sampaikan keluhan, saran, atau aspirasi Anda untuk pembangunan desa yang lebih baik. Setiap laporan akan kami tindak lanjuti dengan serius.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
              <h3 className="font-bold text-blue-900 mb-2">Respon Cepat</h3>
              <p className="text-sm text-blue-700">Laporan Anda akan diverifikasi dalam waktu maksimal 1x24 jam.</p>
            </div>
            <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
              <h3 className="font-bold text-emerald-900 mb-2">Privasi Terjamin</h3>
              <p className="text-sm text-emerald-700">Identitas pelapor dapat disembunyikan jika diperlukan.</p>
            </div>
          </div>

          <div className="p-8 bg-slate-900 rounded-[40px] text-white">
            <h3 className="text-xl font-bold mb-6">Alur Pengaduan</h3>
            <div className="space-y-6">
              {[
                { step: '01', title: 'Kirim Laporan', desc: 'Isi formulir pengaduan dengan data yang valid.' },
                { step: '02', title: 'Verifikasi', desc: 'Petugas akan memeriksa kebenaran laporan Anda.' },
                { step: '03', title: 'Tindak Lanjut', desc: 'Laporan diteruskan ke instansi terkait untuk diselesaikan.' },
                { step: '04', title: 'Selesai', desc: 'Pelapor akan menerima notifikasi hasil penyelesaian.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <span className="text-blue-500 font-mono font-bold">{item.step}</span>
                  <div>
                    <h4 className="font-bold">{item.title}</h4>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[40px] border border-slate-100 shadow-2xl">
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Laporan Diterima!</h2>
              <p className="text-slate-500 mb-8">
                Terima kasih atas partisipasi Anda. Kami akan segera menindaklanjuti laporan ini.
              </p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
              >
                Kirim Laporan Lain
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Nama Pelapor (Bisa Anonim)</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Masukkan nama Anda"
                  className="w-full px-5 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Kategori Laporan</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-5 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                >
                  <option>Infrastruktur</option>
                  <option>Keamanan</option>
                  <option>Kebersihan</option>
                  <option>Pelayanan Publik</option>
                  <option>Lainnya</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Detail Laporan</label>
                <textarea
                  required
                  rows={6}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Ceritakan secara detail keluhan atau saran Anda..."
                  className="w-full px-5 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Lampiran Foto (Opsional)</label>
                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-blue-500 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 bg-slate-50 group-hover:bg-blue-50 text-slate-400 group-hover:text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors">
                    <Upload size={24} />
                  </div>
                  <p className="text-sm text-slate-500">Klik atau seret foto ke sini untuk mengunggah</p>
                  <p className="text-xs text-slate-400 mt-2">Maksimal 5MB (JPG, PNG)</p>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'Mengirim...' : 'Kirim Pengaduan'} <Send size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
