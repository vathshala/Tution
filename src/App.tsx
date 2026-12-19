import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { FloatingEnquiry } from './components/FloatingEnquiry';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CoursesPage } from './pages/CoursesPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import type { CourseItem } from './data/courses';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export const App: React.FC = () => {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  const openEnquiry = (course?: CourseItem | null) => {
    setSelectedCourse(course ?? null);
    setEnquiryOpen(true);
  };

  const closeEnquiry = () => {
    setEnquiryOpen(false);
  };

  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="flex min-h-screen flex-col bg-white text-[#172554]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#1E40AF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar onOpenEnquiry={() => openEnquiry(null)} />

        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenEnquiry={openEnquiry} />} />
            <Route path="/about" element={<AboutPage onOpenEnquiry={openEnquiry} />} />
            <Route path="/courses" element={<CoursesPage onOpenEnquiry={openEnquiry} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<HomePage onOpenEnquiry={openEnquiry} />} />
          </Routes>
        </main>

        <Footer />

        <FloatingEnquiry onOpenEnquiry={() => openEnquiry(null)} />

        <EnquiryModal
          isOpen={enquiryOpen}
          onClose={closeEnquiry}
          selectedCourse={selectedCourse}
        />
      </div>
    </BrowserRouter>
  );
};

export default App;
