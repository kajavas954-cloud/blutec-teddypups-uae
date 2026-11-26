import React from "react";
import useScrollReveal from "../hooks/useScrollReveal.js";
import "../styles/puppyPassport.css";

export default function PuppyPassportSection() {
  const ref = useScrollReveal();

  return (
    <section className="passport-section" id="passport">
      <div className="passport-outer scroll-reveal" ref={ref}>
        {/* Leather-Brown Passport Frame */}
        <div className="passport-book">
          {/* ── Left Page (Dark Cover) ── */}
          <div className="passport-page passport-page-left">
            {/* Faux gold foil crest at top */}
            <div className="passport-crest" aria-hidden="true">
              <svg viewBox="0 0 80 80" fill="none">
                <circle cx="40" cy="40" r="28" stroke="#D4A04A" strokeWidth="1.5" opacity="0.4" />
                <circle cx="40" cy="40" r="22" stroke="#D4A04A" strokeWidth="1" opacity="0.3" />
                <path d="M40 18v8M40 54v8M18 40h8M54 40h8M25 25l5.5 5.5M49.5 49.5l5.5 5.5M55 25l-5.5 5.5M25.5 49.5l-5.5 5.5" stroke="#D4A04A" strokeWidth="1.2" opacity="0.35" strokeLinecap="round" />
                <text x="40" y="43" textAnchor="middle" fill="#D4A04A" fontSize="8" fontFamily="serif" opacity="0.4">✦</text>
              </svg>
            </div>

            <p className="passport-eyebrow">puppy passport</p>
            <h2 className="passport-heading">
              Why
              <br />
              families trust
              <br />
              TeddyPups
            </h2>

            {/* Faux passport number */}
            <p className="passport-number" aria-hidden="true">No. TP-UAE-2024</p>

            {/* Paw decorations */}
            <div className="passport-paw-scatter" aria-hidden="true">
              <span className="paw-print paw-1">🐾</span>
              <span className="paw-print paw-2">🐾</span>
            </div>
          </div>

          {/* ── Center Spine + Mascot ── */}
          <div className="passport-spine-area" aria-hidden="true">
            <div className="passport-spine" />
            <div className="passport-mascot">
              <svg viewBox="0 0 120 110" fill="none" className="passport-mascot-svg">
                <circle cx="24" cy="64" r="9" fill="#EDB366" stroke="#2B160C" strokeWidth="2.4" />
                <ellipse cx="56" cy="74" rx="24" ry="17" fill="#F4C276" stroke="#2B160C" strokeWidth="2.6" />
                <rect x="38" y="84" width="7" height="16" rx="3.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
                <rect x="49" y="84" width="7" height="16" rx="3.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
                <rect x="63" y="84" width="7" height="16" rx="3.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
                <rect x="73" y="84" width="7" height="16" rx="3.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
                <path d="M 64 58 Q 76 62 84 56" stroke="#A34325" strokeWidth="4.5" strokeLinecap="round" />
                <circle cx="76" cy="64" r="3.5" fill="#E8B458" stroke="#2B160C" strokeWidth="1.4" />
                <ellipse cx="57" cy="40" rx="8" ry="13" fill="#EDB366" stroke="#2B160C" strokeWidth="2.4" />
                <ellipse cx="95" cy="40" rx="8" ry="13" fill="#EDB366" stroke="#2B160C" strokeWidth="2.4" />
                <circle cx="76" cy="18" r="8.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
                <circle cx="76" cy="39" r="19" fill="#F4C276" stroke="#2B160C" strokeWidth="2.6" />
                <circle cx="69" cy="35" r="3.2" fill="#2B160C" />
                <circle cx="68" cy="34" r="1.1" fill="#FFFFFF" />
                <circle cx="83" cy="35" r="3.2" fill="#2B160C" />
                <circle cx="82" cy="34" r="1.1" fill="#FFFFFF" />
                <ellipse cx="76" cy="44" rx="8" ry="6" fill="#FCEAD0" stroke="#2B160C" strokeWidth="1.8" />
                <ellipse cx="76" cy="41.5" rx="2.8" ry="2" fill="#2B160C" />
                <path d="M 73.5 45.5 Q 76 48 78.5 45.5" stroke="#2B160C" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* ── Right Page (Cream — Passport Stamps) ── */}
          <div className="passport-page passport-page-right">
            {/* Faint lined paper effect */}
            <div className="passport-lines" aria-hidden="true" />

            {/* 2 × 2 Stamp Grid */}
            <div className="stamps-grid">
              {/* Stamp 1 — Vet-checked (green, tilted left) */}
              <div className="stamp-cell stagger">
                <div className="passport-stamp stamp-green stamp-tilt-1">
                  <div className="stamp-border-outer">
                    <div className="stamp-border-inner">
                      <svg className="stamp-icon" viewBox="0 0 36 36" fill="none">
                        <path d="M18 7c-2 0-3.5 1.2-3.5 3.2s1.5 3.3 3.5 5.3c2-2 3.5-3.3 3.5-5.3S20 7 18 7z" fill="currentColor" />
                        <circle cx="18" cy="25" r="4.5" stroke="currentColor" strokeWidth="2" fill="none" />
                        <path d="M16 25l1.5 1.5L21 23" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="stamp-label">VET-CHECKED<br />&amp; HEALTHY</span>
                      <span className="stamp-date">DUBAI · 2024</span>
                    </div>
                  </div>
                </div>
                <p className="stamp-desc">
                  Every puppy comes vaccinated, dewormed, and with a verified health certificate.
                </p>
              </div>

              {/* Stamp 2 — Korea to Dubai (rust, tilted right) */}
              <div className="stamp-cell stagger">
                <div className="passport-stamp stamp-rust stamp-tilt-2">
                  <div className="stamp-border-outer">
                    <div className="stamp-border-inner">
                      <svg className="stamp-icon" viewBox="0 0 36 36" fill="none">
                        <path d="M10 26l16-12" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 3" strokeLinecap="round" />
                        <path d="M22 15l4-2 1.5 3.5-4 1.5z" fill="currentColor" />
                        <circle cx="10" cy="26" r="2" fill="currentColor" />
                        <circle cx="26" cy="14" r="2" fill="currentColor" />
                      </svg>
                      <span className="stamp-label">KOREA → DUBAI<br />SAFELY</span>
                      <span className="stamp-date">IMPORT · KR</span>
                    </div>
                  </div>
                </div>
                <p className="stamp-desc">
                  Trusted breeders, safe travel, and premium care from start to finish.
                </p>
              </div>

              {/* Stamp 3 — Support 24/7 (brown, tilted left) */}
              <div className="stamp-cell stagger">
                <div className="passport-stamp stamp-brown stamp-tilt-3">
                  <div className="stamp-border-outer">
                    <div className="stamp-border-inner">
                      <svg className="stamp-icon" viewBox="0 0 36 36" fill="none">
                        <rect x="7" y="11" width="22" height="14" rx="3.5" stroke="currentColor" strokeWidth="2" />
                        <path d="M13 18h7M13 22h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                        <circle cx="26" cy="14" r="2.5" fill="currentColor" opacity="0.3" />
                      </svg>
                      <span className="stamp-label">SUPPORT<br />24 / 7</span>
                      <span className="stamp-date">WHATSAPP</span>
                    </div>
                  </div>
                </div>
                <p className="stamp-desc">
                  Always here to help, from choosing your puppy to post-delivery support.
                </p>
              </div>

              {/* Stamp 4 — Trusted worldwide (deep red, tilted right) */}
              <div className="stamp-cell stagger">
                <div className="passport-stamp stamp-red stamp-tilt-4">
                  <div className="stamp-border-outer">
                    <div className="stamp-border-inner">
                      <svg className="stamp-icon" viewBox="0 0 36 36" fill="none">
                        <circle cx="18" cy="18" r="10" stroke="currentColor" strokeWidth="2" />
                        <path d="M18 8v20M8 18h20" stroke="currentColor" strokeWidth="1.4" />
                        <ellipse cx="18" cy="18" rx="5" ry="10" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                      <span className="stamp-label">TRUSTED BY<br />FAMILIES<br />WORLDWIDE</span>
                      <span className="stamp-date">UAE · GCC</span>
                    </div>
                  </div>
                </div>
                <p className="stamp-desc">
                  Puppies delivered to loving homes all around the world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
