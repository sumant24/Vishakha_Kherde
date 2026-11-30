import React, { useEffect } from 'react';
import { X, Printer } from 'lucide-react';
import {
  PROFILE,
  SKILL_GROUPS,
  EXPERIENCE,
  EDUCATION,
  PROJECTS,
} from '../data/portfolioData';

export default function CvModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae"
    >
      <div className="modal-box" style={{ maxWidth: 880 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: 16,
            borderBottom: '1px solid var(--line)',
            marginBottom: 24,
            gap: 12,
          }}
        >
          <span className="label">Curriculum Vitae · Architectural Sheet</span>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              className="btn-deck"
              onClick={() => window.print()}
            >
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              className="btn-outline-sm"
              onClick={onClose}
              aria-label="Close CV"
            >
              <X size={15} />
              <span>Close</span>
            </button>
          </div>
        </div>

        <div
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--line)',
            padding: 36,
            borderRadius: 4,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
              paddingBottom: 20,
              borderBottom: '2px solid var(--ink)',
            }}
          >
            <div>
              <span className="mono-tag">{PROFILE.role}</span>
              <h2 style={{ margin: '6px 0 0', fontSize: 40 }}>{PROFILE.name}</h2>
            </div>
            <div style={{ fontSize: 13.5, textAlign: 'right', lineHeight: 1.6 }}>
              <div>{PROFILE.location}</div>
              <div>{PROFILE.email}</div>
              <div>{PROFILE.phone}</div>
            </div>
          </div>

          <div style={{ marginTop: 22 }}>
            <span className="label">Profile</span>
            <p style={{ fontSize: 14.5, marginTop: 6 }}>{PROFILE.aboutParagraphs[0]}</p>
          </div>

          <div className="cv-columns">
            <div>
              <span className="label">Experience</span>
              {EXPERIENCE.map((e, i) => (
                <div key={i} style={{ marginTop: 10 }}>
                  <div style={{ fontWeight: 600, color: 'var(--ink)' }}>
                    {e.title} · {e.org}
                  </div>
                  <div className="mono-tag">{e.when}</div>
                  <p style={{ fontSize: 13.5, marginTop: 4 }}>{e.desc}</p>
                </div>
              ))}

              <div style={{ marginTop: 22 }}>
                <span className="label">Selected BIM Projects</span>
                <ul style={{ marginTop: 8, paddingLeft: 16, fontSize: 13.5 }}>
                  {PROJECTS.map((p) => (
                    <li key={p.id} style={{ marginBottom: 4 }}>
                      <strong>{p.title}</strong> ({p.tools}) — {p.deliverables}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <span className="label">Education</span>
              {EDUCATION.map((ed, i) => (
                <div key={i} style={{ marginTop: 10 }}>
                  <div style={{ fontWeight: 600, color: 'var(--ink)', fontSize: 14.5 }}>
                    {ed.title}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--muted)' }}>
                    {ed.org} · {ed.when}
                  </div>
                </div>
              ))}

              <div style={{ marginTop: 22 }}>
                <span className="label">Technical Software</span>
                {SKILL_GROUPS.map((g) => (
                  <div key={g.category} style={{ marginTop: 8, fontSize: 13.5 }}>
                    <strong style={{ color: 'var(--ink)' }}>{g.category}: </strong>
                    <span>{g.tools.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
