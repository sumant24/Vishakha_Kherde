import React, { useEffect, useState } from 'react';
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function ProjectModal({ project, initialImageIdx = null, onClose }) {
  const [lightboxIdx, setLightboxIdx] = useState(initialImageIdx);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setLightboxIdx(initialImageIdx);
    setZoomed(false);
  }, [project, initialImageIdx]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIdx !== null) {
          setLightboxIdx(null);
          setZoomed(false);
        } else {
          onClose();
        }
      } else if (lightboxIdx !== null) {
        if (e.key === 'ArrowRight') {
          setLightboxIdx((i) => (i + 1) % project.images.length);
          setZoomed(false);
        } else if (e.key === 'ArrowLeft') {
          setLightboxIdx((i) => (i - 1 + project.images.length) % project.images.length);
          setZoomed(false);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, lightboxIdx, onClose]);

  if (!project) return null;

  const activeImg = lightboxIdx !== null ? project.images[lightboxIdx] : null;

  return (
    <>
      <div
        className="modal-backdrop"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} dossier`}
      >
        <div className="modal-box">
          <div className="modal-head-row">
            <div className="sec-head">
              <span className="num">{project.number}</span>
              <span className="divider" />
              <span className="label">{project.type}</span>
              <span className="mono-tag" style={{ marginLeft: 4 }}>
                [{project.sheetCode}]
              </span>
            </div>

            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close dossier"
            >
              <X size={18} />
            </button>
          </div>

          <h2 style={{ marginTop: 10, marginBottom: 14 }}>{project.title}</h2>
          <p style={{ fontSize: 16.5, maxWidth: 860 }}>{project.description}</p>

          <div className="spec-grid">
            <div>
              <span className="label">Tools</span>
              <strong>{project.tools}</strong>
            </div>
            <div>
              <span className="label">Role</span>
              <strong>{project.role}</strong>
            </div>
            <div>
              <span className="label">Level / Stage</span>
              <strong>{project.lod}</strong>
            </div>
            <div>
              <span className="label">Deliverables</span>
              <strong>{project.deliverables}</strong>
            </div>
          </div>

          {project.highlights && (
            <div className="highlights-box">
              <span className="label">Key Scope &amp; Documentation Highlights</span>
              <ul>
                {project.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="label">Drawings &amp; Visualizations ({project.images.length})</span>
            <span className="mono-tag">Click any plate to inspect full-screen</span>
          </div>

          <div className="gallery-grid">
            {project.images.map((img, idx) => (
              <div
                className="gallery-item"
                key={img.src}
                onClick={() => {
                  setLightboxIdx(idx);
                  setZoomed(false);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIdx(idx);
                    setZoomed(false);
                  }
                }}
              >
                <div className="plate">
                  <img src={img.src} alt={img.label} loading="lazy" />
                </div>
                <div className="gallery-caption">
                  <span>{img.label}</span>
                  <Maximize2 size={13} style={{ flexShrink: 0, color: 'var(--muted)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {activeImg && (
        <div
          className="lightbox-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setLightboxIdx(null);
              setZoomed(false);
            }
          }}
        >
          <div className="lightbox-bar">
            <div>
              <div className="mono-tag" style={{ color: 'rgba(255,255,255,0.65)' }}>
                {project.number} · {project.title} ({lightboxIdx + 1} / {project.images.length})
              </div>
              <div style={{ fontSize: 14, fontWeight: 500, marginTop: 2 }}>{activeImg.label}</div>
            </div>

            <div className="lightbox-controls">
              <button
                type="button"
                className="lb-btn"
                onClick={() => {
                  setLightboxIdx((i) => (i - 1 + project.images.length) % project.images.length);
                  setZoomed(false);
                }}
              >
                <ChevronLeft size={15} />
                <span>Prev</span>
              </button>
              <button
                type="button"
                className="lb-btn"
                onClick={() => {
                  setLightboxIdx((i) => (i + 1) % project.images.length);
                  setZoomed(false);
                }}
              >
                <span>Next</span>
                <ChevronRight size={15} />
              </button>
              <button
                type="button"
                className="lb-btn"
                onClick={() => setZoomed((z) => !z)}
              >
                {zoomed ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
                <span>{zoomed ? 'Fit' : 'Zoom 1.45×'}</span>
              </button>
              <button
                type="button"
                className="lb-btn"
                onClick={() => {
                  setLightboxIdx(null);
                  setZoomed(false);
                }}
              >
                <X size={15} />
                <span>Close</span>
              </button>
            </div>
          </div>

          <div className="lightbox-stage">
            <img
              src={activeImg.src}
              alt={activeImg.label}
              className={zoomed ? 'zoomed' : ''}
              onClick={() => setZoomed((z) => !z)}
            />
          </div>
        </div>
      )}
    </>
  );
}

