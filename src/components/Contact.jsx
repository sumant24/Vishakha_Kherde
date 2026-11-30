import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  return (
    <>
      <section className="contact-section" id="contact">
        <div className="wrap contact-grid">
          <div className="reveal">
            <div className="sec-head">
              <span className="num">06</span>
              <span className="divider" />
              <span className="label">Contact</span>
            </div>
            <h2>Let&apos;s build something well-coordinated.</h2>
            <p style={{ fontSize: 17, maxWidth: 460 }}>
              Open to Junior Architect and BIM Modeler roles. I&apos;d be glad to walk
              you through any drawing set, clash report, or render in detail.
            </p>
          </div>

          <div className="c-list reveal">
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
      </section>

      <footer>
        <div className="wrap">
          <span>
            © {PROFILE.year} {PROFILE.name}
          </span>
          <span>
            {PROFILE.role} · {PROFILE.location}
          </span>
        </div>
      </footer>
    </>
  );
}

