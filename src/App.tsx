import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { EducationLeadershipSection } from './components/EducationLeadershipSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className={resumeOpen ? 'no-print' : ''}>
        <Navbar />
        <main>
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <ExperienceSection />
          <CredentialsSection />
          <ProjectsSection />
          <EducationLeadershipSection />
          <SkillsSection />
          <ResumeSection onOpenResume={() => setResumeOpen(true)} />
          <ContactSection />
        </main>
        <Footer />
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
