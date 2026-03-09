import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';
import Chatbot from './components/Chatbot';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import NewsPage from './pages/NewsPage';
import ServicesPage from './pages/ServicesPage';
import StatusPage from './pages/StatusPage';
import StatisticsPage from './pages/StatisticsPage';
import TransparencyPage from './pages/TransparencyPage';
import ComplaintsPage from './pages/ComplaintsPage';
import AdminDashboard from './pages/AdminDashboard';
import { useEffect } from 'react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-white">
        <Routes>
          {/* Admin routes don't use the main layout */}
          <Route path="/admin" element={<AdminDashboard />} />
          
          {/* Public routes use Navbar and Footer */}
          <Route
            path="*"
            element={
              <>
                <Navbar />
                <main className="flex-grow">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/profil" element={<ProfilePage />} />
                    <Route path="/berita" element={<NewsPage />} />
                    <Route path="/layanan" element={<ServicesPage />} />
                    <Route path="/status" element={<StatusPage />} />
                    <Route path="/statistik" element={<StatisticsPage />} />
                    <Route path="/transparansi" element={<TransparencyPage />} />
                    <Route path="/pengaduan" element={<ComplaintsPage />} />
                  </Routes>
                </main>
                <Footer />
                <Chatbot />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}
