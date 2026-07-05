import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/shared/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import HealthcareDashboard from './pages/healthcare/HealthcareDashboard';
import Hospitals from './pages/healthcare/Hospitals';
import HospitalDetail from './pages/healthcare/HospitalDetail';
import BloodDonation from './pages/blood/BloodDonation';
import Donors from './pages/blood/Donors';
import FloodDashboard from './pages/flood/FloodDashboard';
import Report from './pages/flood/Report';
import Community from './pages/flood/Community';
import JobsDashboard from './pages/employment/JobsDashboard';
import JobDetail from './pages/employment/JobDetail';
import Employers from './pages/employment/Employers';
import Applications from './pages/employment/Applications';
import Dashboard from './pages/Dashboard';
import Notifications from './pages/Notifications';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Help from './pages/Help';
import Support from './pages/Support';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/about" element={<Layout><About /></Layout>} />
          <Route path="/services" element={<Layout><Services /></Layout>} />
          <Route path="/services/:slug" element={<Layout><Services /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />
          <Route path="/healthcare" element={<Layout><HealthcareDashboard /></Layout>} />
          <Route path="/hospitals" element={<Layout><Hospitals /></Layout>} />
          <Route path="/hospital/:id" element={<Layout><HospitalDetail /></Layout>} />
          <Route path="/blood" element={<Layout><BloodDonation /></Layout>} />
          <Route path="/donors" element={<Layout><Donors /></Layout>} />
          <Route path="/flood" element={<Layout><FloodDashboard /></Layout>} />
          <Route path="/report" element={<Layout><Report /></Layout>} />
          <Route path="/community" element={<Layout><Community /></Layout>} />
          <Route path="/jobs" element={<Layout><JobsDashboard /></Layout>} />
          <Route path="/job/:id" element={<Layout><JobDetail /></Layout>} />
          <Route path="/employers" element={<Layout><Employers /></Layout>} />
          <Route path="/applications" element={<Layout><Applications /></Layout>} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/notifications" element={<Layout><Notifications /></Layout>} />
          <Route path="/analytics" element={<Layout><Analytics /></Layout>} />
          <Route path="/settings" element={<Layout><Settings /></Layout>} />
          <Route path="/help" element={<Layout><Help /></Layout>} />
          <Route path="/support" element={<Layout><Support /></Layout>} />
          <Route path="/privacy" element={<Layout><Privacy /></Layout>} />
          <Route path="/terms" element={<Layout><Terms /></Layout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  );
}
