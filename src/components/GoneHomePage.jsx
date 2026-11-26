import React from "react";
import GONE_HOME_ENTRIES from "../data/goneHomeData.js";
import Footer from "./Footer.jsx";
import "../styles/goneHomePage.css";

export default function GoneHomePage({ onNavigate }) {
  return (
    <main className="gh-page">
      <section className="gh-pinboard-section">
        <div className="gh-container">

          {/* ═══ TWO-COLUMN HEADER ═══ */}
          <header className="gh-hero-grid">

            {/* Left — giant heading + CTA */}
            <div className="gh-hero-left">
              <p className="gh-eyebrow">every puppy found a home</p>

              {/* Giant two-line heading matching image 1 */}
              <h1 className="gh-heading">
                <span className="gh-heading-line">Gone</span>
                <span className="gh-heading-line">
                  home
                  <span className="gh-heading-heart" aria-hidden="true">
                    {/* Terracotta heart outline — same size ratio as image 1 */}
                    <svg
                      width="52"
                      height="48"
                      viewBox="0 0 30 28"
                      fill="none"
                      style={{ display: "inline-block" }}
                    >
                      <path
                        d="M15 26C15 26 2 18.5 2 9.5C2 5.36 5.36 2 9.5 2C12.03 2 14.26 3.33 15 5.26C15.74 3.33 17.97 2 20.5 2C24.64 2 28 5.36 28 9.5C28 18.5 15 26 15 26Z"
                        stroke="#C06540"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </span>
              </h1>

              <p className="gh-subcopy">
                Every puppy here has already joined a loving family. Looking for
                one just like them? Tell us — we'll help you find your match.
              </p>

              <button
                className="gh-cta-btn"
                onClick={() => onNavigate && onNavigate("puppies")}
              >
                See available puppies
                <span className="btn-arrow" aria-hidden="true">→</span>
              </button>
            </div>

            {/* Right — puppy on striped counter box (image 1) */}
            <div className="gh-hero-right">
              {/* Poodle puppy illustration peeking over counter */}
              <svg className="gh-badge-puppy" viewBox="0 0 100 95" fill="none">
                {/* Fluffy ears */}
                <ellipse cx="30" cy="28" rx="13" ry="20" fill="#E3A557" stroke="#2B160C" strokeWidth="2.2" />
                <ellipse cx="70" cy="28" rx="13" ry="20" fill="#E3A557" stroke="#2B160C" strokeWidth="2.2" />
                {/* Top puff */}
                <circle cx="50" cy="12" r="10" fill="#E3A557" stroke="#2B160C" strokeWidth="2" />
                {/* Head */}
                <circle cx="50" cy="40" r="24" fill="#F4C276" stroke="#2B160C" strokeWidth="2.4" />
                {/* Eyes */}
                <circle cx="41" cy="36" r="3.4" fill="#2B160C" />
                <circle cx="39.6" cy="34.6" r="1.2" fill="#FFF" />
                <circle cx="59" cy="36" r="3.4" fill="#2B160C" />
                <circle cx="57.6" cy="34.6" r="1.2" fill="#FFF" />
                {/* Blush */}
                <ellipse cx="34" cy="43" rx="4" ry="2.4" fill="#E9917A" opacity="0.5" />
                <ellipse cx="66" cy="43" rx="4" ry="2.4" fill="#E9917A" opacity="0.5" />
                {/* Snout */}
                <ellipse cx="50" cy="48" rx="10" ry="7" fill="#FCEAD0" stroke="#2B160C" strokeWidth="1.8" />
                <ellipse cx="50" cy="45" rx="3.2" ry="2.2" fill="#2B160C" />
                <path d="M46 50 Q50 54 54 50" stroke="#2B160C" strokeWidth="1.6" strokeLinecap="round" />
                {/* Paws resting on counter edge */}
                <ellipse cx="34" cy="78" rx="10" ry="7" fill="#F4C276" stroke="#2B160C" strokeWidth="2" />
                <ellipse cx="66" cy="78" rx="10" ry="7" fill="#F4C276" stroke="#2B160C" strokeWidth="2" />
              </svg>

              {/* Striped counter box */}
              <div className="gh-badge-counter">
                <div className="gh-badge-counter-stripes" />
                <span className="gh-badge-counter-label">tickets home</span>
              </div>
            </div>
          </header>

          {/* ═══ TICKET CARDS GRID ═══ */}
          <div className="gh-tickets-grid">
            {GONE_HOME_ENTRIES.map((pup) => {
              /* Split route into origin / dest for arrow rendering */
              const routeParts = pup.route.split(" ---> ");
              const origin = routeParts[0] || pup.route;
              const dest   = routeParts[1] || "HOME";

              return (
                <article className="gh-ticket" key={pup.id}>
                  {/* ── Main ticket body ── */}
                  <div className="gh-ticket-body">
                    <span className="gh-ticket-label">one ticket home</span>

                    <div className="gh-ticket-main">
                      <img
                        className="gh-ticket-portrait"
                        src={pup.img}
                        alt={pup.name}
                        loading="lazy"
                      />
                      <div className="gh-ticket-info">
                        <h3 className="gh-ticket-name">{pup.name}</h3>
                        <p className="gh-ticket-breed">
                          {pup.breed}, {pup.sex}
                        </p>
                      </div>
                    </div>

                    {/* Route strip — matches image 2 (plain text + arrow) */}
                    <div className="gh-ticket-route">
                      <span>{origin}</span>
                      <span className="gh-route-arrow">——→</span>
                      <span className="gh-route-dest">
                        {dest}
                        <span className="gh-route-heart" aria-hidden="true">♥</span>
                      </span>
                    </div>
                  </div>

                  {/* ── Golden "admit one" stub ── */}
                  <div className="gh-ticket-stub">
                    <span className="gh-ticket-stub-text">admit one</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ Dark wave bridge → Footer ═══ */}
      <div className="gh-footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path
            d="M0,40 C320,0 480,70 720,35 C960,0 1120,55 1440,25 L1440,80 L0,80Z"
            fill="#2B160C"
          />
        </svg>
      </div>

      <Footer onNavigate={onNavigate} />
    </main>
  );
}
