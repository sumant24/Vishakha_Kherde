import React from 'react';
import { WORKFLOW_STEPS } from '../data/portfolioData';

export default function Workflow() {
  return (
    <section className="arch-section" id="workflow">
      <div className="wrap">
        <div className="reveal">
          <div className="sec-head">
            <span className="num">05</span>
            <span className="divider" />
            <span className="label">BIM Methodology</span>
          </div>
          <h2>From model to site-ready.</h2>
        </div>

        <div className="flow-grid reveal">
          {WORKFLOW_STEPS.map((step) => (
            <div className="flow-step" key={step.num}>
              <div className="flow-top">
                <span className="n">{step.num}</span>
                <span className="mono-tag">{step.subtitle}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <div className="tl-tags" style={{ marginBottom: 14 }}>
                {step.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
              <div className="flow-deliver">Output: {step.deliverable}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

