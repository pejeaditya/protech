import { useState } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import MobileMenu from './components/MobileMenu';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import WorkpieceSimulator from './components/WorkpieceSimulator';
import RFQEstimator from './components/RFQEstimator';
import MethodologyTimeline from './components/MethodologyTimeline';
import MachinerySection from './components/MachinerySection';
import ProjectsSection from './components/ProjectsSection';
import ClientsGrid from './components/ClientsGrid';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-steel-50 dark:bg-steel-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 font-sans tech-grid min-h-screen">
      <AnnouncementBar />
      <Navbar
        onToggleTheme={toggleTheme}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <main>
        <div id="about">
          <HeroSection />
        </div>
        <ServicesSection />
        <WorkpieceSimulator isDark={isDark} />
        <RFQEstimator />
        <MethodologyTimeline />
        <MachinerySection />
        <ProjectsSection />
        <ClientsGrid />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
