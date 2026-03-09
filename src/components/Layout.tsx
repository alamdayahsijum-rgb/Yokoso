import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Landmark, Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Beranda', path: '/' },
  { name: 'Profil', path: '/profil' },
  { name: 'Berita', path: '/berita' },
  { name: 'Layanan', path: '/layanan' },
  { name: 'Statistik', path: '/statistik' },
  { name: 'Transparansi', path: '/transparansi' },
  { name: 'Pengaduan', path: '/pengaduan' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Landmark className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 leading-tight">Desa Digital</h1>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Portal Resmi Pemerintah Desa</p>
              </div>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/admin"
              className="ml-4 px-5 py-2 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-slate-800 transition-colors"
            >
              Admin
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-blue-600 p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-base font-medium ${
                    location.pathname === link.path
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 bg-slate-900 text-white rounded-xl text-base font-medium text-center mt-4"
              >
                Dashboard Admin
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Landmark className="text-white" size={24} />
              </div>
              <h2 className="text-xl font-bold text-white">Desa Digital</h2>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Mewujudkan tata kelola pemerintahan desa yang transparan, akuntabel, dan melayani masyarakat dengan teknologi digital.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Tautan Cepat</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/profil" className="hover:text-white transition-colors">Profil Desa</Link></li>
              <li><Link to="/layanan" className="hover:text-white transition-colors">Layanan Online</Link></li>
              <li><Link to="/berita" className="hover:text-white transition-colors">Berita Terkini</Link></li>
              <li><Link to="/statistik" className="hover:text-white transition-colors">Statistik Desa</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Layanan Publik</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Cek Pajak Kendaraan</a></li>
              <li><a href="#" className="hover:text-white transition-colors">BPJS Kesehatan</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bantuan Sosial</a></li>
              <li><Link to="/pengaduan" className="hover:text-white transition-colors">Lapor Keluhan</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Kontak Kami</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-500 shrink-0" />
                <span>Jl. Raya Desa No. 123, Kecamatan Maju Jaya, Kabupaten Sejahtera</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-500 shrink-0" />
                <span>(021) 1234-5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-500 shrink-0" />
                <span>kontak@desadigital.id</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 Pemerintah Desa Digital. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Kebijakan Privasi</a>
            <a href="#" className="hover:text-white">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
