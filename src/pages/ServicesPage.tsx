import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const serviceTypes = [
  { id: 'sku', name: 'Surat Keterangan Usaha (SKU)', icon: FileText },
  { id: 'domisili', name: 'Surat Keterangan Domisili', icon: FileText },
  { id: 'nikah', name: 'Surat Pengantar Nikah', icon: FileText },
  { id: 'sktm', name: 'Surat Keterangan Tidak Mampu (SKTM)', icon: FileText },
];

export default function ServicesPage() {
  const [selectedType, setSelectedType] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    nik: '',
    address: '',
    phone: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType) return alert('Pilih jenis surat terlebih dahulu');
    
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, type: selectedType }),
      });
      const data = await res.json();
      setSubmittedId(data.id);
      setFormData({ name: '', nik: '', address: '', phone: '', description: '' });
      setSelectedType('');
    } catch (error) {
      alert('Gagal mengirim permohonan');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Layanan Mandiri Online</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Ajukan permohonan surat keterangan tanpa harus datang ke kantor desa. Cukup isi formulir dan pantau statusnya secara online.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Sidebar: Service Types */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Pilih Jenis Surat</h2>
          {serviceTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.name)}
              className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                selectedType === type.name
                  ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-lg shadow-blue-600/10'
                  : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200'
              }`}
            >
              <div className={`p-3 rounded-xl ${selectedType === type.name ? 'bg-blue-600 text-white' : 'bg-slate-100'}`}>
                <type.icon size={20} />
              </div>
              <span className="font-semibold text-sm">{type.name}</span>
            </button>
          ))}

          <div className="mt-12 p-6 bg-amber-50 rounded-3xl border border-amber-100">
            <div className="flex items-center gap-3 text-amber-700 mb-3">
              <AlertCircle size={20} />
              <h3 className="font-bold">Informasi Penting</h3>
            </div>
            <p className="text-xs text-amber-800 leading-relaxed">
              Pastikan data yang Anda masukkan sesuai dengan KTP/KK. Kesalahan data dapat menyebabkan penolakan permohonan. Proses verifikasi biasanya memakan waktu 1-2 hari kerja.
            </p>
          </div>
        </div>

        {/* Main Content: Form */}
        <div className="lg:col-span-2">
          {submittedId ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-12 rounded-[40px] border border-slate-100 shadow-xl text-center"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Permohonan Terkirim!</h2>
              <p className="text-slate-500 mb-8">
                Terima kasih. Permohonan Anda telah kami terima dengan nomor registrasi:
              </p>
              <div className="bg-slate-50 p-6 rounded-2xl mb-8">
                <span className="text-4xl font-mono font-bold text-blue-600">#{submittedId}</span>
              </div>
              <p className="text-sm text-slate-400 mb-8">
                Simpan nomor di atas untuk mengecek status permohonan Anda di halaman "Cek Status".
              </p>
              <button 
                onClick={() => setSubmittedId(null)}
                className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
              >
                Buat Permohonan Baru
              </button>
            </motion.div>
          ) : (
            <div className="bg-white p-8 md:p-12 rounded-[40px] border border-slate-100 shadow-xl">
              <h2 className="text-2xl font-bold text-slate-900 mb-8">
                {selectedType ? `Formulir ${selectedType}` : 'Silakan Pilih Jenis Surat'}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Nama Lengkap</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Sesuai KTP"
                      className="w-full px-5 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">NIK (Nomor Induk Kependudukan)</label>
                    <input
                      required
                      type="text"
                      value={formData.nik}
                      onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                      placeholder="16 Digit Angka"
                      className="w-full px-5 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Alamat Lengkap</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Alamat domisili saat ini"
                    className="w-full px-5 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Nomor Telepon / WhatsApp</label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Contoh: 08123456789"
                    className="w-full px-5 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Keterangan / Keperluan</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Jelaskan tujuan pembuatan surat ini"
                    className="w-full px-5 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || !selectedType}
                  className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'Mengirim...' : 'Kirim Permohonan'} <Send size={18} />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
