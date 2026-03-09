import React, { useState } from 'react';
import { Search, Loader2, CheckCircle2, Clock, CheckCircle, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Application } from '../types';

export default function StatusPage() {
  const [searchId, setSearchId] = useState('');
  const [result, setResult] = useState<Application | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId) return;

    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch(`/api/applications/${searchId}`);
      if (!res.ok) throw new Error('Nomor permohonan tidak ditemukan');
      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'diproses': return <Clock className="text-amber-500" size={32} />;
      case 'disetujui': return <CheckCircle className="text-blue-500" size={32} />;
      case 'selesai': return <CheckCircle2 className="text-green-500" size={32} />;
      default: return <XCircle className="text-slate-400" size={32} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'diproses': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'disetujui': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'selesai': return 'bg-green-50 text-green-700 border-green-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Cek Status Permohonan</h1>
        <p className="text-slate-500">Masukkan nomor registrasi permohonan Anda untuk melihat perkembangan proses.</p>
      </div>

      <form onSubmit={handleSearch} className="relative mb-12">
        <input
          type="text"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          placeholder="Contoh: 123"
          className="w-full pl-14 pr-32 py-5 bg-white border-2 border-slate-100 rounded-3xl shadow-xl shadow-slate-200/50 focus:border-blue-500 outline-none transition-all text-xl font-mono"
        />
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
        <button
          type="submit"
          disabled={isLoading}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Cari'}
        </button>
      </form>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 flex items-center gap-4"
          >
            <XCircle size={24} />
            <p className="font-medium">{error}</p>
          </motion.div>
        )}

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-[40px] border border-slate-100 shadow-2xl overflow-hidden"
          >
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Jenis Permohonan</span>
                  <h2 className="text-2xl font-bold text-slate-900">{result.type}</h2>
                </div>
                <div className={`px-6 py-3 rounded-2xl border flex items-center gap-3 ${getStatusColor(result.status)}`}>
                  {getStatusIcon(result.status)}
                  <span className="font-bold uppercase tracking-wider text-sm">{result.status}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Nama Pemohon</p>
                  <p className="text-lg font-semibold text-slate-800">{result.name}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Tanggal Pengajuan</p>
                  <p className="text-lg font-semibold text-slate-800">
                    {new Date(result.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${result.status === 'diproses' || result.status === 'disetujui' || result.status === 'selesai' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    <Clock size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-900">Permohonan Diterima</p>
                    <p className="text-sm text-slate-500">Dokumen Anda sedang dalam antrean verifikasi petugas.</p>
                  </div>
                </div>
                <div className="w-px h-8 bg-slate-200 ml-5" />
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${result.status === 'disetujui' || result.status === 'selesai' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    <CheckCircle size={20} />
                  </div>
                  <div className="flex-1">
                    <p className={`font-bold ${result.status === 'disetujui' || result.status === 'selesai' ? 'text-slate-900' : 'text-slate-400'}`}>Verifikasi Disetujui</p>
                    <p className="text-sm text-slate-500">Dokumen telah diperiksa dan sedang dalam proses penandatanganan.</p>
                  </div>
                </div>
                <div className="w-px h-8 bg-slate-200 ml-5" />
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${result.status === 'selesai' ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    <CheckCircle2 size={20} />
                  </div>
                  <div className="flex-1">
                    <p className={`font-bold ${result.status === 'selesai' ? 'text-slate-900' : 'text-slate-400'}`}>Selesai & Siap Diambil</p>
                    <p className="text-sm text-slate-500">Silakan datang ke kantor desa dengan membawa fotokopi KTP.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
