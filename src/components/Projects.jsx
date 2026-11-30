import React, { useState, useMemo } from 'react';
import { ArrowUpRight, LayoutGrid, Layers, Maximize2 } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'revit', label: 'Revit' },
  { key: 'navisworks', label: 'Navisworks' },
  { key: 'enscape', label: 'Enscape' },
  { key: 'rhino', label: 'Rhino' },
];

export default function Projects({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState('studies'); // 'studies' | 'archive'
  const [activeThumbs, setActiveThumbs] = useState({});

  const counts = useMemo(() => {
    const map = { all: PROJECTS.length };
    PROJECTS.forEach((p) => {
      map[p.tag] = (map[p.tag] || 0) + 1;
    });
    return map;
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.tag === activeFilter);
  }, [activeFilter]);

  const allPlates = useMemo(() => {
    const plates = [];
    visibleProjects.forEach((project) => {
      project.images.forEach((img, imgIdx) => {
        plates.push({
          id: `${project.id}-${imgIdx}`,
          project,
          imgIdx,
          src: img.src,
          label: img.label,
          isSheet: img.isSheet,
          group: `${project.number} · ${project.title}`,
          tool: project.tools,
          sheetCode: project.sheetCode,
        });
      });
    });
    if (activeFilter === 'all') {
      plates.push({
        id: 'profile-portrait',
        project: null,
        imgIdx: 0,
        src: PROFILE.portrait,
        label: 'Architect Portrait · Vishakha Kherde',
        isSheet: false,
        group: '00 · Profile',
        tool: 'Portrait',
        sheetCode: 'BIO',
      });
    }
    return plates;
  }, [visibleProjects, activeFilter]);

  const totalUniquePhotos = 25;

  return (
    <section className="arch-section" id="projects">
      <div className="wrap">
        <div className="projects-top reveal">
          <div>
            <div className="sec-head">
              <span className="num">04</span>
              <span className="divider" />
              <span className="label">Selected Projects &amp; Visual Archive</span>
            </div>
            <h2 style={{ marginBottom: 0 }}>Selected work.</h2>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <div className="filters" role="tablist" aria-label="Filter projects by software">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === f.key}
                  className={activeFilter === f.key ? 'active' : ''}
                  onClick={() => setActiveFilter(f.key)}
                >
                  <span>{f.label}</span>
                  <span className="count">{counts[f.key] || 0}</span>
                </button>
              ))}
            </div>

            <div className="view-switch" role="group" aria-label="View layout">
              <button
                type="button"
                className={viewMode === 'studies' ? 'active' : ''}
                onClick={() => setViewMode('studies')}
              >
                <Layers size={14} />
                <span>Case Studies</span>
              </button>
              <button
                type="button"
                className={viewMode === 'archive' ? 'active' : ''}
                onClick={() => setViewMode('archive')}
              >
                <LayoutGrid size={14} />
                <span>All Plates ({totalUniquePhotos})</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'studies' ? (
          <div className="projects-grid">
            {visibleProjects.map((project) => {
              const currentIdx = activeThumbs[project.id] || 0;
              const currentImg = project.images[currentIdx] || project.images[0];

              return (
                <article
                  key={project.id}
                  className="project-card"
                  onClick={() => onSelectProject(project, null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project, null);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect project ${project.title}`}
                >
                  <div className="project-card-top">
                    <span className="project-sheet-pill">
                      {project.number} · {project.sheetCode}
                    </span>
                    <span className="mono-tag">
                      Plate {currentIdx + 1} / {project.images.length}
                    </span>
                  </div>

                  <div className="plate">
                    <img
                      src={currentImg.src}
                      alt={`${project.title} — ${currentImg.label}`}
                      loading="lazy"
                    />
                  </div>
                  <div className="plate-meta-bar">
                    <span className="plate-title" title={currentImg.label}>
                      {currentImg.label}
                    </span>
                    <span className="mono-tag">{project.tools}</span>
                  </div>

                  {/* Interactive strip showing EVERY photo in this project */}
                  <div
                    className="project-thumbs"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${project.title} plates`}
                  >
                    {project.images.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        className={`project-thumb-btn ${idx === currentIdx ? 'active' : ''}`}
                        onClick={() =>
                          setActiveThumbs((prev) => ({ ...prev, [project.id]: idx }))
                        }
                        title={img.label}
                        aria-label={`Preview ${img.label}`}
                      >
                        <img src={img.src} alt={img.label} loading="lazy" />
                      </button>
                    ))}
                  </div>

                  <div className="project-info">
                    <div>
                      <h3>{project.title}</h3>
                      <div className="project-type">{project.type}</div>
                    </div>
                    <span className="mono-tag">{project.tools}</span>
                  </div>

                  <p className="project-summary">{project.summary}</p>

                  <span className="project-cta">
                    <span>Open Dossier &amp; Zoom ({project.images.length} Plates)</span>
                    <ArrowUpRight size={14} />
                  </span>
                </article>
              );
            })}
          </div>
        ) : (
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 18,
                flexWrap: 'wrap',
                gap: 8,
              }}
            >
              <span className="label">
                Showing {allPlates.length} plates — click any plate to open full-screen zoom
              </span>
              <span className="mono-tag">COMPLETE DRAWING &amp; RENDER INDEX</span>
            </div>

            <div className="archive-grid">
              {allPlates.map((plate, i) => (
                <div
                  key={plate.id}
                  className="archive-card"
                  onClick={() => {
                    if (plate.project) {
                      onSelectProject(plate.project, plate.imgIdx);
                    }
                  }}
                  role={plate.project ? 'button' : 'figure'}
                  tabIndex={plate.project ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (plate.project && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      onSelectProject(plate.project, plate.imgIdx);
                    }
                  }}
                >
                  <div className="project-card-top" style={{ marginBottom: 8 }}>
                    <span className="project-sheet-pill">
                      #{String(i + 1).padStart(2, '0')} · {plate.sheetCode}
                    </span>
                    {plate.project && (
                      <Maximize2 size={13} style={{ color: 'var(--muted)' }} />
                    )}
                  </div>
                  <div className="plate">
                    <img src={plate.src} alt={plate.label} loading="lazy" />
                  </div>
                  <div className="archive-meta">
                    <span className="mono-tag">{plate.group}</span>
                    <strong>{plate.tool}</strong>
                    <span>{plate.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
