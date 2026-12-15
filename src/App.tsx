import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FloatingDock } from './components/FloatingDock';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { SideProjects } from './components/SideProjects';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { ContactCTA } from './components/ContactCTA';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ContactModal } from './components/ContactModal';
import { Project } from './data/portfolioData';
import { HirePage } from './pages/HirePage';

export function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  if (path === '/hire') {
    return <HirePage />;
  }

  return <PortfolioHome />;
}

function PortfolioHome() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleScrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-neutral-900 flex flex-col justify-between selection:bg-[#3b66ff] selection:text-white relative">
      {/* Top Studio Gray Hero Section (matching Figma layout) */}
      <div className="w-full hero-bg-studio relative overflow-hidden">
        <Navbar onOpenContact={() => setIsContactModalOpen(true)} />
        <Hero onScrollToProjects={handleScrollToProjects} />
      </div>

      {/* Main Content Sections */}
      <main className="w-full flex-1">

        {/* About Section: 2 Columns */}
        <About onOpenContact={() => setIsContactModalOpen(true)} />

        {/* Featured Projects Grid ("Impressive Works") */}
        <Projects onSelectProject={(p) => setSelectedProject(p)} />

        <SideProjects />

        <Services />

        {/* Dark Bento Skills Grid ("Skills that fuel my passion") */}
        <Skills />

        {/* Leadership & Experience Section */}
        <Experience />

        {/* Contact CTA Section ("Got a project in mind? Let's talk") */}
        <ContactCTA onOpenContact={() => setIsContactModalOpen(true)} />
      </main>

      {/* Footer Banner with Massive Full-Bleed Name */}
      <Footer />

      {/* Floating Interactive Dock Pill (Sticky at bottom viewport) */}
      <FloatingDock onOpenContact={() => setIsContactModalOpen(true)} />

      {/* Interactive Project Architecture Drawer / Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Interactive Contact & Inquiry Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  );
}

export default App;

