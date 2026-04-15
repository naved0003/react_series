import HeroSection from '../sections/Hero/HeroSection';
import AboutSection from '../sections/About/AboutSection';
import ProjectsSection from '../sections/Projects/ProjectsSection';
import DashboardPreviewSection from '../sections/DashboardPreview/DashboardPreviewSection';
import ContactSection from '../sections/Contact/ContactSection';

function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <DashboardPreviewSection />
      <ContactSection />
    </main>
  );
}

export default HomePage;
