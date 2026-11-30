import React from 'react';
import { EXPERIENCE, EDUCATION } from '../data/portfolioData';

export default function Experience() {
  return (
    <section className="arch-section" id="experience">
      <div className="wrap">
        <div className="reveal">
          <div className="sec-head">
            <span className="num">03</span>
            <span className="divider" />
            <span className="label">Experience &amp; Education</span>
          </div>
          <h2>Where I&apos;ve learned.</h2>
        </div>

        <div className="tl-grid">
          <div className="reveal">
            <div className="tl-col-head">
              <span className="label">Practical Experience</span>
              <span className="mono-tag">01</span>
            </div>
            {EXPERIENCE.map((item, i) => (
              <div className="tl-item" key={i}>
                <span className="when">{item.when}</span>
                <h3>{item.title}</h3>
                <div className="org">{item.org}</div>
                <p>{item.desc}</p>
                {item.tags && (
                  <div className="tl-tags">
                    {item.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="reveal">
            <div className="tl-col-head">
              <span className="label">Academic Background</span>
              <span className="mono-tag">04</span>
            </div>
            {EDUCATION.map((item, i) => (
              <div className="tl-item" key={i}>
                <span className="when">{item.when}</span>
                <h3>{item.title}</h3>
                <div className="org">{item.org}</div>
                {item.desc && <p>{item.desc}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

