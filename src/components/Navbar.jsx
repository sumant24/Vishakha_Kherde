import React, { useState } from 'react';
import { Menu, X, Presentation, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, onOpenDeck, onOpenCv }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <div className="wrap">
        <a href="#top" className="brand" onClick={handleNavClick}>
          <span className="mono-mark">{PROFILE.monogram}</span>
          <span className="brand-meta">
            <strong>{PROFILE.name}</strong>
            <span>{PROFILE.role}</span>
          </span>
        </a>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
              onClick={handleNavClick}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="btn-outline-sm hide-mobile"
            onClick={onOpenCv}
            title="View & Print Architectural CV"
          >
            <FileText size={14} />
            <span>CV</span>
          </button>
          <button
            type="button"
            className="btn-deck"
            onClick={onOpenDeck}
            title="Open Fullscreen Presentation Deck (Shortcut: P)"
          >
            <Presentation size={14} />
            <span>Present</span>
          </button>
          <button
            type="button"
            className="menu-btn"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </nav>
  );
}

