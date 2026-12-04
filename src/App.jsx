import PageLoader from './components/PageLoader.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import HeroSection from './components/HeroSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import ExperienceSection from './components/ExperienceSection.jsx';
import ContactSection from './components/ContactSection.jsx';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-ink font-display text-paper antialiased">
      <PageLoader />
      <SiteHeader />
      <main id="home">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <ExperienceSection />
        <ContactSection />
      </main>
    </div>
  );
}
