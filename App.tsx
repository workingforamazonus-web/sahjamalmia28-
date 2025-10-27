
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Import Page Components
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TeamPage from './pages/TeamPage';
import ServicesPage from './pages/ServicesPage';
import WordPressIntroPage from './pages/WordPressIntroPage';
import WordPressProcessPage from './pages/WordPressProcessPage';
import WordPressPortfolioPage from './pages/WordPressPortfolioPage';
import UIDesignIntroPage from './pages/UIDesignIntroPage';
import UIDesignProcessPage from './pages/UIDesignProcessPage';
import UIDesignPortfolioPage from './pages/UIDesignPortfolioPage';
import KDPIntroPage from './pages/KDPIntroPage';
import KDPProcessPage from './pages/KDPProcessPage';
import KDPPortfolioPage from './pages/KDPPortfolioPage';
import CoverDesignIntroPage from './pages/CoverDesignIntroPage';
import CoverDesignProcessPage from './pages/CoverDesignProcessPage';
import CoverDesignPortfolioPage from './pages/CoverDesignPortfolioPage';
import PortfolioPage from './pages/PortfolioPage';
import FAQPage from './pages/FAQPage';
import TestimonialsPage from './pages/TestimonialsPage';
import ContactPage from './pages/ContactPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Header />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team" element={<TeamPage />} />
          
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/wordpress" element={<WordPressIntroPage />} />
          <Route path="/services/wordpress/process" element={<WordPressProcessPage />} />
          <Route path="/services/wordpress/portfolio" element={<WordPressPortfolioPage />} />
          
          <Route path="/services/ui-design" element={<UIDesignIntroPage />} />
          <Route path="/services/ui-design/process" element={<UIDesignProcessPage />} />
          <Route path="/services/ui-design/portfolio" element={<UIDesignPortfolioPage />} />

          <Route path="/services/kdp" element={<KDPIntroPage />} />
          <Route path="/services/kdp/process" element={<KDPProcessPage />} />
          <Route path="/services/kdp/portfolio" element={<KDPPortfolioPage />} />

          <Route path="/services/cover-design" element={<CoverDesignIntroPage />} />
          <Route path="/services/cover-design/process" element={<CoverDesignProcessPage />} />
          <Route path="/services/cover-design/portfolio" element={<CoverDesignPortfolioPage />} />
          
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  );
};

export default App;
