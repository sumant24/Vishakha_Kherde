import React from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';

export default function Skills() {
  return (
    <section className="arch-section" id="skills">
      <div className="wrap">
        <div className="reveal">
          <div className="sec-head">
            <span className="num">02</span>
            <span className="divider" />
            <span className="label">Software &amp; Skills</span>
          </div>
          <h2>A complete BIM toolkit.</h2>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article className="skill-card reveal" key={group.category}>
              <span className="mono-tag">{group.code}</span>
              <h3>{group.title}</h3>
              <p className="skill-desc">{group.desc}</p>
              <div className="chips">
                {group.tools.map((tool) => (
                  <span className="chip" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

