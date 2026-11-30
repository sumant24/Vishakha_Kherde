import React from 'react';
import { PROFILE } from '../data/portfolioData';

export default function About() {
  return (
    <section className="arch-section" id="about">
      <div className="wrap about-grid">
        <div className="portrait-card reveal">
          <div className="plate">
            <img src={PROFILE.portrait} alt={`Portrait of ${PROFILE.name}`} />
          </div>
          <div className="portrait-foot">
            <span className="label">{PROFILE.name}</span>
            <span className="mono-tag">B.Arch · BIM</span>
          </div>
        </div>

        <div className="about-text reveal">
          <div className="sec-head">
            <span className="num">01</span>
            <span className="divider" />
            <span className="label">About Me</span>
          </div>

          <h2>{PROFILE.aboutTitle}</h2>

          {PROFILE.aboutParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}

          <div className="facts">
            {PROFILE.quickFacts.map((fact) => (
              <div key={fact.label}>
                <span className="label">{fact.label}</span>
                <strong>{fact.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

