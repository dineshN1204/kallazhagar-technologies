import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Portfolio from './pages/Portfolio';
import ProjectDetail from './pages/ProjectDetail';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';
import { PipLogin } from './pages/auth/PipLogin';
import { AdminNav } from './components/layout/admin-nav';
import Overview from './pages/admin/Overview';
import Enquiries from './pages/admin/Enquiries';
import AdminServices from './pages/admin/Services';
import AdminPortfolio from './pages/admin/Portfolio';
import AdminBlog from './pages/admin/Blog';
import Invite from './pages/admin/Invite';
import ServiceEdit from './pages/admin/ServiceEdit';
import PortfolioEdit from './pages/admin/PortfolioEdit';
import BlogEdit from './pages/admin/BlogEdit';
import Settings from './pages/admin/Settings';
import ChatWidget from './components/chat/ChatWidget';

function AdminLayout() {
  const { user, isAdmin, loading, roleLoaded } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/auth/login" replace />;
  // Role check in flight — show a spinner instead of bouncing back to login.
  if (!roleLoaded) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center" aria-label="Loading admin">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-white/15 border-t-volt" />
      </div>
    );
  }
  if (!isAdmin()) return <Navigate to="/auth/login" replace />;
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-ink md:flex-row">
      <AdminNav />
      <div className="min-w-0 flex-1">
        <main className="pt-4"><Outlet /></main>
      </div>
    </div>
  );
}

export default function App() {
  const { loading } = useAuth();
  if (loading) return null;
  return (
    <>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/:slug" element={<ServiceDetail />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/portfolio/:slug" element={<ProjectDetail />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogDetail />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy-policy" element={<Privacy />} />
      <Route path="/terms-and-conditions" element={<Terms />} />
      <Route path="/auth/login" element={<PipLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Overview />} />
        <Route path="enquiries" element={<Enquiries />} />
        <Route path="invite" element={<Invite />} />
        <Route path="settings" element={<Settings />} />
        <Route path="services" element={<AdminServices />} />
        <Route path="services/new" element={<ServiceEdit />} />
        <Route path="services/:id" element={<ServiceEdit />} />
        <Route path="portfolio" element={<AdminPortfolio />} />
        <Route path="portfolio/new" element={<PortfolioEdit />} />
        <Route path="portfolio/:id" element={<PortfolioEdit />} />
        <Route path="blog" element={<AdminBlog />} />
        <Route path="blog/new" element={<BlogEdit />} />
        <Route path="blog/:id" element={<BlogEdit />} />
      </Route>
      <Route path="*" element={<NotFound />} />
      </Routes>
      <ChatWidget />
    </>
  );
}
