import React, { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { CreativeVenturesPage } from './pages/CreativeVenturesPage';
import { EducationLeadershipPage } from './pages/EducationLeadershipPage';
import { BlogResearchPage } from './pages/BlogResearchPage';
import { ContactPage } from './pages/ContactPage';
import { CvPage } from './pages/CvPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const NotFoundPage: React.FC = () => (
  <div className="mx-auto max-w-2xl px-4 py-28 text-center space-y-5">
    <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4AF37]">404</p>
    <h1 className="font-editorial text-4xl font-bold text-white">Page Not Found</h1>
    <p className="text-sm text-zinc-400">
      The section you requested does not exist on this site.
    </p>
    <Link
      to="/"
      className="inline-flex items-center rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#050505] hover:bg-[#F0D58C]"
    >
      Return Home
    </Link>
  </div>
);

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#050505] text-zinc-100">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/publications" element={<PublicationsPage />} />
            <Route path="/creative" element={<CreativeVenturesPage />} />
            <Route path="/education" element={<EducationLeadershipPage />} />
            <Route path="/research" element={<BlogResearchPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/cv" element={<CvPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
