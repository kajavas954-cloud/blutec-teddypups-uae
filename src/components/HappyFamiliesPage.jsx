import React, { useState, useEffect } from "react";
import { HAPPY_FAMILIES_POLAROIDS } from "../data/happyFamiliesData.js";
import Footer from "./Footer.jsx";
import puppyMaxFallback from "../assets/puppy-max.jpg";
import "../styles/happyFamiliesPage.css";

export default function HappyFamiliesPage({ onNavigate }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedPhoto(null);
    };
    if (selectedPhoto) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPhoto]);

  return (
    <main className="hf-page">
      <section className="hf-pinboard-section">
        <div className="hf-container">
          {/* ═══ TWO-COLUMN HEADER (Matches Reference Exact Layout) ═══ */}
          <header className="hf-hero-grid">
            <div className="hf-hero-left">
              <p className="hf-eyebrow">our wall of happy endings</p>
              <h1 className="hf-heading">
                Happy
                <br />
                <span className="hf-heading-row">
                  families
                  <svg
                    className="hf-heart-svg"
                    viewBox="0 0 42 38"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M21 34.5C21 34.5 4 23.8 4 12.2C4 6.8 8.3 2.8 13.4 2.8C16.7 2.8 19.6 4.6 21 7.2C22.4 4.6 25.3 2.8 28.6 2.8C33.7 2.8 38 6.8 38 12.2C38 23.8 21 34.5 21 34.5Z"
                      stroke="#B86B35"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="hf-subcopy">
                Nothing makes us happier than seeing our puppies in loving homes!
                Here are some beautiful moments shared by our amazing clients
                after welcoming their furry friends.
              </p>
              <p className="hf-count-line">64 moments and counting</p>
            </div>

            {/* Right: Ruled Lined-Paper Note Card with Blue Tape */}
            <div className="hf-hero-right">
              <div className="hf-note-card">
                <span className="hf-note-tape" aria-hidden="true" />
                <blockquote className="hf-note-quote">
                  &ldquo;TeddyPups truly made our dream a reality. They
                  supported us at every step of the import journey. Our
                  Maltipoo arrived healthy, cheerful, and absolutely perfect.
                  Having 24/7 support throughout the process gave us complete
                  peace of mind.&rdquo;
                </blockquote>
                <cite className="hf-note-cite">Sarah M., Dubai, UAE</cite>
              </div>
            </div>
          </header>

          {/* ═══ 4-COLUMN MASONRY POLAROID PHOTO WALL ═══ */}
          <div className="hf-polaroid-masonry">
            {HAPPY_FAMILIES_POLAROIDS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="hf-polaroid-card"
                style={{
                  "--tilt": item.tilt,
                  "--photo-aspect": item.aspect,
                  "--tape-color": item.tapeColor,
                }}
                onClick={() => setSelectedPhoto(item)}
              >
                <span className="hf-tape-strip" aria-hidden="true" />
                <div className="hf-photo-frame">
                  <img
                    src={item.img}
                    alt={item.caption || "Happy family with their TeddyPup"}
                    className="hf-photo-img"
                    loading="lazy"
                    style={{ objectFit: "cover", objectPosition: "center 20%" }}
                    onError={(e) => {
                      if (item.fallback && e.target.src !== item.fallback) {
                        e.target.src = item.fallback;
                      } else {
                        e.target.onerror = null;
                        e.target.src = puppyMaxFallback;
                      }
                    }}
                  />
                </div>
                {item.caption && (
                  <p className="hf-photo-caption">{item.caption}</p>
                )}
              </button>
            ))}
          </div>

          {/* ═══ CLOSING SIGN-OFF ═══ */}
          <div className="hf-closing-signoff">
            <div className="hf-mascot-stage">
              <div className="hf-aww-bubble">Aww!</div>
              <svg
                viewBox="0 0 120 110"
                fill="none"
                className="hf-mascot-svg"
                aria-hidden="true"
              >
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
            <p className="hf-signoff-caption">
              every one of them was a Teddy Pup once
            </p>
          </div>
        </div>

        {/* Curved Dark Wave into Espresso Footer */}
        <div className="hf-footer-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="hf-wave-svg">
            <path
              d="M0,40 C260,96 520,6 760,48 C1000,90 1240,16 1440,52 L1440,96 L0,96 Z"
              fill="#221008"
            />
          </svg>
        </div>
      </section>

      {/* Dark Espresso Footer */}
      <Footer onNavigate={onNavigate} />

      {/* Polaroid Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="hf-modal-backdrop"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption || "Happy family photo"}
        >
          <div className="hf-modal-polaroid" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="hf-modal-close"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo"
            >
              ×
            </button>
            <div className="hf-modal-img-wrap">
              <img
                src={selectedPhoto.img}
                alt={selectedPhoto.caption || "Happy family with puppy"}
                className="hf-modal-img"
                onError={(e) => {
                  if (selectedPhoto.fallback && e.target.src !== selectedPhoto.fallback) {
                    e.target.src = selectedPhoto.fallback;
                  } else {
                    e.target.onerror = null;
                    e.target.src = puppyMaxFallback;
                  }
                }}
              />
            </div>
            {selectedPhoto.caption && (
              <p className="hf-modal-caption">{selectedPhoto.caption}</p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
