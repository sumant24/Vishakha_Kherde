import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Workflow from './components/Workflow';
import Contact from './components/Contact';
import ProjectModal from './components/ProjectModal';
import PresentationDeck from './components/PresentationDeck';
import CvModal from './components/CvModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedImageIdx, setSelectedImageIdx] = useState(null);
  const [deckOpen, setDeckOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  const handleSelectProject = (project, imgIdx = null) => {
    setSelectedProject(project);
    setSelectedImageIdx(imgIdx);
  };

  // Scroll reveal animation
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Active nav section tracking
  useEffect(() => {
    const sectionIds = ['about', 'skills', 'experience', 'projects', 'workflow', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => io.observe(sec));
    return () => io.disconnect();
  }, []);

  // Keyboard shortcut 'p' for Presentation Mode when no modal is open
  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        e.key.toLowerCase() === 'p' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !selectedProject &&
        !cvOpen &&
        !deckOpen
      ) {
        setDeckOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, cvOpen, deckOpen]);

  return (
    <>
      <Navbar
        activeSection={activeSection}
        onOpenDeck={() => setDeckOpen(true)}
        onOpenCv={() => setCvOpen(true)}
      />

      <main>
        <Hero
          onOpenDeck={() => setDeckOpen(true)}
          onOpenCv={() => setCvOpen(true)}
        />
        <About />
        <Skills />
        <Experience />
        <Projects onSelectProject={handleSelectProject} />
        <Workflow />
        <Contact />
      </main>

      <ProjectModal
        project={selectedProject}
        initialImageIdx={selectedImageIdx}
        onClose={() => {
          setSelectedProject(null);
          setSelectedImageIdx(null);
        }}
      />

      <PresentationDeck
        isOpen={deckOpen}
        onClose={() => setDeckOpen(false)}
      />

      <CvModal
        isOpen={cvOpen}
        onClose={() => setCvOpen(false)}
      />
    </>
  );
}

