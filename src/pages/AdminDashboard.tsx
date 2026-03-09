import React, { useState, useEffect } from 'react';
import { LayoutDashboard, FileText, MessageSquare, Plus, Edit, Trash2, Check, X, Clock } from 'lucide-react';
import { Application, Complaint, News } from '../types';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'news' | 'applications' | 'complaints'>('news');
  const [news, setNews] = useState<News[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [isAddingNews, setIsAddingNews] = useState(false);
  const [newNews, setNewNews] = useState({ title: '', content: '', category: 'Pembangunan', image: '' });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    const res = await fetch(`/api/${activeTab}`);
    const data = await res.json();
    if (activeTab === 'news') setNews(data);
    else if (activeTab === 'applications') setApplications(data);
    else setComplaints(data);
  };

  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/news', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newNews, date: new Date().toISOString() }),
    });
    setIsAddingNews(false);
    setNewNews({ title: '', content: '', category: 'Pembangunan', image: '' });
    fetchData();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white p-6 hidden lg:block">
        <div className="flex items-center gap-3 mb-12">
          <div className="bg-blue-600 p-2 rounded-lg">
            <LayoutDashboard size={20} />
          </div>
          <h2 className="text-xl font-bold">Admin Panel</h2>
        </div>
        
        <nav className="space-y-2">
          {[
            { id: 'news', name: 'Kelola Berita', icon: FileText },
            { id: 'applications', name: 'Permohonan Surat', icon: FileText },
            { id: 'complaints', name: 'Laporan Warga', icon: MessageSquare },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeTab === item.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <item.icon size={18} />
              {item.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            {activeTab === 'news' ? 'Manajemen Berita' : activeTab === 'applications' ? 'Daftar Permohonan' : 'Daftar Pengaduan'}
          </h1>
          {activeTab === 'news' && (
            <button 
              onClick={() => setIsAddingNews(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-blue-700"
            >
              <Plus size={18} /> Tambah Berita
            </button>
          )}
        </div>

        {/* News Tab */}
        {activeTab === 'news' && (
          <div className="grid grid-cols-1 gap-4">
            {news.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <img src={item.image || 'https://picsum.photos/100'} className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-500">{item.date} • {item.category}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600"><Edit size={18} /></button>
                  <button className="p-2 text-slate-400 hover:text-red-600"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Pemohon</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Jenis Surat</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900">{app.name}</p>
                      <p className="text-xs text-slate-500">{app.nik}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{app.type}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                        app.status === 'selesai' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-1 text-green-600 hover:bg-green-50 rounded"><Check size={18} /></button>
                        <button className="p-1 text-red-600 hover:bg-red-50 rounded"><X size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Complaints Tab */}
        {activeTab === 'complaints' && (
          <div className="space-y-4">
            {complaints.map((c) => (
              <div key={c.id} className="bg-white p-6 rounded-xl border border-slate-200">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded uppercase mb-2 inline-block">
                      {c.category}
                    </span>
                    <h3 className="font-bold text-slate-900">{c.name || 'Anonim'}</h3>
                  </div>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock size={14} /> {new Date(c.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mb-4">{c.description}</p>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded hover:bg-blue-700">Tindak Lanjut</button>
                  <button className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded hover:bg-slate-200">Arsipkan</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add News Modal */}
        {isAddingNews && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white w-full max-w-2xl rounded-2xl p-8 shadow-2xl">
              <h2 className="text-xl font-bold mb-6">Tambah Berita Baru</h2>
              <form onSubmit={handleAddNews} className="space-y-4">
                <input
                  required
                  type="text"
                  placeholder="Judul Berita"
                  value={newNews.title}
                  onChange={(e) => setNewNews({ ...newNews, title: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                />
                <select
                  value={newNews.category}
                  onChange={(e) => setNewNews({ ...newNews, category: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500"
                >
                  <option>Pembangunan</option>
                  <option>Kegiatan</option>
                  <option>Pengumuman</option>
                  <option>Ekonomi</option>
                </select>
                <textarea
                  required
                  rows={6}
                  placeholder="Konten Berita"
                  value={newNews.content}
                  onChange={(e) => setNewNews({ ...newNews, content: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-blue-500 resize-none"
                />
                <div className="flex justify-end gap-3 mt-6">
                  <button 
                    type="button"
                    onClick={() => setIsAddingNews(false)}
                    className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-50 rounded-lg"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700"
                  >
                    Simpan Berita
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
