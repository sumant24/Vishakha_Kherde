import React from 'react';
import { ArrowDownRight, Presentation, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero({ onOpenDeck, onOpenCv }) {
  return (
    <header className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="reveal in">
          <div className="hero-eyebrow">
            <span className="status-dot" aria-hidden="true" />
            <span className="label">BIM Portfolio · {PROFILE.year}</span>
          </div>

          <h1>
            {PROFILE.headlinePrefix} <em>{PROFILE.headlineAccent}</em>{' '}
            {PROFILE.headlineSuffix}
          </h1>

          <p className="lead">{PROFILE.lead}</p>

          <div className="hero-meta">
            <div>
              <span className="label">Role</span>
              <strong>{PROFILE.shortRole}</strong>
            </div>
            <div>
              <span className="label">Based in</span>
              <strong>{PROFILE.location}</strong>
            </div>
            <div>
              <span className="label">Status</span>
              <strong>{PROFILE.status}</strong>
            </div>
          </div>

          <div className="btns">
            <a href="#projects" className="btn btn-dark">
              <span>View Projects</span>
              <ArrowDownRight size={16} />
            </a>
            <button type="button" className="btn btn-line" onClick={onOpenDeck}>
              <Presentation size={16} />
              <span>Presentation Deck</span>
            </button>
            <button type="button" className="btn btn-line" onClick={onOpenCv}>
              <FileText size={16} />
              <span>Resume / CV</span>
            </button>
          </div>
        </div>

        <div className="hero-frame reveal in">
          <div className="plate cover">
            <img
              src={PROFILE.heroImage}
              alt="Office reception lobby render with black marble and walnut finishes"
            />
          </div>
          <div className="hero-cap">
            <span className="label">{PROFILE.heroCaption}</span>
            <span className="mono-tag">INT-01 · {PROFILE.heroTool}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

