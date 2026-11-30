import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import {
  PROFILE,
  SKILL_GROUPS,
  WORKFLOW_STEPS,
  PROJECTS,
  EDUCATION,
  EXPERIENCE,
} from '../data/portfolioData';

const TOTAL_SLIDES = 5 + PROJECTS.length; // Cover, Profile+Toolkit, Workflow, 6 Projects, All 25 Plates, Contact

export default function PresentationDeck({ isOpen, onClose }) {
  const [slide, setSlide] = useState(0);
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const pendingImgRef = useRef(null);

  const allDeckPlates = [
    ...PROJECTS.flatMap((p, pIdx) =>
      p.images.map((img, iIdx) => ({
        src: img.src,
        label: `${p.title} — ${img.label}`,
        slideTarget: 3 + pIdx,
        imgTarget: iIdx,
      }))
    ),
    {
      src: PROFILE.portrait,
      label: `Profile — ${PROFILE.name}`,
      slideTarget: 1,
      imgTarget: 0,
    },
  ];

  useEffect(() => {
    if (pendingImgRef.current !== null) {
      setSelectedImgIdx(pendingImgRef.current);
      pendingImgRef.current = null;
    } else {
      setSelectedImgIdx(0);
    }
  }, [slide]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setSlide((s) => Math.min(TOTAL_SLIDES - 1, s + 1));
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSlide((s) => Math.max(0, s - 1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const progressPct = ((slide + 1) / TOTAL_SLIDES) * 100;
  const isProjectSlide = slide >= 3 && slide < 3 + PROJECTS.length;
  const activeProject = isProjectSlide ? PROJECTS[slide - 3] : null;

  const slideLabels = [
    'Cover',
    'Profile & Toolkit',
    'BIM Pipeline',
    ...PROJECTS.map((p) => `${p.number} ${p.title}`),
    'All 25 Plates',
    'Contact',
  ];

  return (
    <div className="deck-overlay" role="dialog" aria-modal="true" aria-label="Portfolio Presentation Mode">
      <header className="deck-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="mono-mark" style={{ width: 32, height: 32, fontSize: 18 }}>
            {PROFILE.monogram}
          </span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
              {PROFILE.name} — Portfolio Presentation
            </div>
            <div className="mono-tag" style={{ fontSize: 11 }}>
              SLIDE {String(slide + 1).padStart(2, '0')} / {String(TOTAL_SLIDES).padStart(2, '0')} ·{' '}
              {slideLabels[slide]}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="mono-tag hide-mobile">Use ← → or Space to navigate · Esc to exit</span>
          <button type="button" className="btn-outline-sm" onClick={onClose}>
            <X size={15} />
            <span>Exit Deck</span>
          </button>
        </div>
      </header>

      <div className="deck-progress-track">
        <div className="deck-progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <main className="deck-stage">
        <div className="deck-sheet">
          {/* SLIDE 0: COVER */}
          {slide === 0 && (
            <div className="deck-cover-grid">
              <div>
                <div className="hero-eyebrow">
                  <span className="status-dot" />
                  <span className="label">Architectural &amp; BIM Portfolio · {PROFILE.year}</span>
                </div>
                <h1 style={{ fontSize: 'clamp(38px, 4.5vw, 62px)', margin: '20px 0 16px' }}>
                  {PROFILE.headlinePrefix}{' '}
                  <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>
                    {PROFILE.headlineAccent}
                  </em>{' '}
                  {PROFILE.headlineSuffix}
                </h1>
                <p style={{ fontSize: 16.5, marginBottom: 24 }}>{PROFILE.lead}</p>
                <div className="facts" style={{ marginTop: 0 }}>
                  <div>
                    <span className="label">Candidate</span>
                    <strong style={{ fontSize: 21 }}>{PROFILE.name}</strong>
                  </div>
                  <div>
                    <span className="label">Qualification</span>
                    <strong style={{ fontSize: 21 }}>B.Arch · BIM</strong>
                  </div>
                  <div>
                    <span className="label">Location</span>
                    <strong style={{ fontSize: 21 }}>{PROFILE.location}</strong>
                  </div>
                </div>
              </div>
              <div>
                <div className="plate cover" style={{ aspectRatio: '16 / 9' }}>
                  <img src={PROFILE.heroImage} alt="Office reception lobby render" />
                </div>
                <div className="plate-meta-bar">
                  <span className="plate-title">Featured Render · Office Lobby &amp; Reception</span>
                  <span className="mono-tag">Enscape</span>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 1: PROFILE, EXPERIENCE & TOOLKIT */}
          {slide === 1 && (
            <div>
              <div className="sec-head">
                <span className="num">01</span>
                <span className="divider" />
                <span className="label">Profile &amp; BIM Capabilities</span>
              </div>
              <h2 style={{ marginBottom: 18 }}>Foundation &amp; Complete BIM Toolkit</h2>
              <div className="deck-profile-grid">
                <div style={{ background: 'var(--paper)', padding: 20, border: '1px solid var(--line)', borderRadius: 3 }}>
                  <span className="label">Executive Summary</span>
                  <p style={{ fontSize: 14.5, marginTop: 8 }}>{PROFILE.aboutParagraphs[0]}</p>
                </div>
                <div style={{ background: 'var(--paper)', padding: 20, border: '1px solid var(--line)', borderRadius: 3 }}>
                  <span className="label">Credentials &amp; Internship</span>
                  <div style={{ marginTop: 10, fontSize: 14 }}>
                    <div style={{ marginBottom: 8 }}>
                      <strong>{EXPERIENCE[0].title}</strong> · {EXPERIENCE[0].org} ({EXPERIENCE[0].when})
                    </div>
                    <div style={{ marginBottom: 8 }}>
                      <strong>{EDUCATION[0].title}</strong> · {EDUCATION[0].org} ({EDUCATION[0].when})
                    </div>
                    <div>
                      <strong>{EDUCATION[1].title}</strong> · {EDUCATION[1].org} ({EDUCATION[1].when})
                    </div>
                  </div>
                </div>
              </div>
              <div className="skills-grid" style={{ marginTop: 0 }}>
                {SKILL_GROUPS.map((g) => (
                  <div className="skill-card" style={{ padding: 18 }} key={g.category}>
                    <span className="mono-tag">{g.code}</span>
                    <h3 style={{ fontSize: 20, margin: '8px 0' }}>{g.title}</h3>
                    <div className="chips">
                      {g.tools.map((t) => (
                        <span className="chip" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 2: BIM WORKFLOW */}
          {slide === 2 && (
            <div>
              <div className="sec-head">
                <span className="num">02</span>
                <span className="divider" />
                <span className="label">End-to-End Delivery Pipeline</span>
              </div>
              <h2>From Design Intent to Coordinated Construction Sheets</h2>
              <div className="flow-grid">
                {WORKFLOW_STEPS.map((step) => (
                  <div className="flow-step" key={step.num}>
                    <div className="flow-top">
                      <span className="n">{step.num}</span>
                      <span className="mono-tag">{step.subtitle}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                    <div className="tl-tags" style={{ marginBottom: 12 }}>
                      {step.tools.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="flow-deliver">{step.deliverable}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDES 3..8: PROJECTS */}
          {activeProject && (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 14,
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <div className="sec-head">
                  <span className="num">{activeProject.number}</span>
                  <span className="divider" />
                  <span className="label">{activeProject.type}</span>
                </div>
                <span className="mono-tag">
                  SHEET {activeProject.sheetCode} · {activeProject.tools} · {activeProject.lod}
                </span>
              </div>

              <div className="deck-project-grid">
                <div>
                  <div
                    className="plate framed"
                    style={{ aspectRatio: '16 / 10' }}
                  >
                    <img
                      src={activeProject.images[selectedImgIdx]?.src}
                      alt={activeProject.images[selectedImgIdx]?.label}
                    />
                  </div>
                  <div className="plate-meta-bar">
                    <span className="plate-title">
                      {activeProject.images[selectedImgIdx]?.label}
                    </span>
                    <span className="mono-tag">
                      {selectedImgIdx + 1} / {activeProject.images.length}
                    </span>
                  </div>

                  {activeProject.images.length > 1 && (
                    <div className="project-thumbs">
                      {activeProject.images.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          className={`project-thumb-btn ${i === selectedImgIdx ? 'active' : ''}`}
                          onClick={() => setSelectedImgIdx(i)}
                          title={img.label}
                        >
                          <img src={img.src} alt={img.label} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h2 style={{ fontSize: 38, marginTop: 0, marginBottom: 12 }}>
                    {activeProject.title}
                  </h2>
                  <p style={{ fontSize: 15, marginBottom: 18 }}>{activeProject.description}</p>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 10,
                      padding: 14,
                      background: 'var(--paper)',
                      border: '1px solid var(--line)',
                      borderRadius: 3,
                      marginBottom: 16,
                      fontSize: 13.5,
                    }}
                  >
                    <div>
                      <span className="label">Role</span>
                      <div style={{ fontWeight: 600, color: 'var(--ink)' }}>{activeProject.role}</div>
                    </div>
                    <div>
                      <span className="label">Deliverables</span>
                      <div style={{ fontWeight: 600, color: 'var(--ink)' }}>
                        {activeProject.deliverables}
                      </div>
                    </div>
                  </div>

                  <span className="label">Key Takeaways</span>
                  <ul
                    style={{
                      listStyle: 'none',
                      marginTop: 8,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                    }}
                  >
                    {activeProject.highlights.map((h, i) => (
                      <li
                        key={i}
                        style={{
                          display: 'flex',
                          gap: 8,
                          fontSize: 13.5,
                          alignItems: 'flex-start',
                        }}
                      >
                        <CheckCircle2
                          size={15}
                          style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 3 }}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 9: ALL 25 PLATES CONTACT SHEET */}
          {slide === TOTAL_SLIDES - 2 && (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 12,
                  marginBottom: 14,
                }}
              >
                <div className="sec-head">
                  <span className="num">09</span>
                  <span className="divider" />
                  <span className="label">Complete Portfolio Visual Index</span>
                </div>
                <span className="mono-tag">25 PLATES · CLICK ANY PLATE TO JUMP TO PROJECT</span>
              </div>
              <h2 style={{ marginBottom: 18, fontSize: 34 }}>
                All Construction Sheets, Clash Views &amp; Renders
              </h2>
              <div className="deck-contact-sheet">
                {allDeckPlates.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => {
                      pendingImgRef.current = item.imgTarget;
                      setSlide(item.slideTarget);
                    }}
                    title={item.label}
                    style={{
                      padding: 4,
                      background: 'var(--paper)',
                      border: '1px solid var(--line)',
                      borderRadius: 3,
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ aspectRatio: '16/10', overflow: 'hidden', borderRadius: 2, background: 'var(--mat)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img
                        src={item.src}
                        alt={item.label}
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <div
                      className="mono-tag"
                      style={{
                        fontSize: 10,
                        marginTop: 4,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')} · {item.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 10: CLOSING */}
          {slide === TOTAL_SLIDES - 1 && (
            <div className="deck-contact-grid">
              <div>
                <div className="sec-head">
                  <span className="num">10</span>
                  <span className="divider" />
                  <span className="label">Thank You</span>
                </div>
                <h2 style={{ fontSize: 'clamp(36px, 4.5vw, 56px)' }}>
                  Open to Junior Architect &amp; BIM Modeler Roles.
                </h2>
                <p style={{ fontSize: 16.5, marginBottom: 20 }}>
                  Thank you for reviewing this portfolio. I look forward to discussing how my
                  Revit documentation, Navisworks clash coordination, and visualization skills can
                  support your project teams.
                </p>
                <button type="button" className="btn btn-dark" onClick={onClose}>
                  <span>Return to Interactive Website</span>
                </button>
              </div>
              <div className="c-list">
                <a href={`mailto:${PROFILE.email}`}>
                  <span className="label">Email</span>
                  <span>{PROFILE.email}</span>
                </a>
                <a href={PROFILE.phoneHref}>
                  <span className="label">Phone</span>
                  <span>{PROFILE.phone}</span>
                </a>
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  <span className="label">LinkedIn</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {PROFILE.linkedinLabel} <ArrowUpRight size={15} />
                  </span>
                </a>
                <div className="c-row">
                  <span className="label">Location</span>
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="deck-footer">
        <button
          type="button"
          className="btn-outline-sm"
          disabled={slide === 0}
          onClick={() => setSlide((s) => Math.max(0, s - 1))}
          style={{ opacity: slide === 0 ? 0.45 : 1 }}
        >
          <ChevronLeft size={15} />
          <span>Previous</span>
        </button>

        <div className="deck-dots">
          {slideLabels.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`deck-dot ${idx === slide ? 'active' : ''}`}
              onClick={() => setSlide(idx)}
              title={lbl}
            >
              {String(idx + 1).padStart(2, '0')}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn-deck"
          disabled={slide === TOTAL_SLIDES - 1}
          onClick={() => setSlide((s) => Math.min(TOTAL_SLIDES - 1, s + 1))}
          style={{ opacity: slide === TOTAL_SLIDES - 1 ? 0.45 : 1 }}
        >
          <span>Next Slide</span>
          <ChevronRight size={15} />
        </button>
      </footer>
    </div>
  );
}
