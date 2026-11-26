import React, { useMemo, useState, useEffect, useRef } from "react";
import {
  FILTER_OPTIONS,
  AVAILABLE_PUPPIES,
  GONE_HOME_PUPPIES,
} from "../data/puppiesData.js";
import Footer from "./Footer.jsx";
import "../styles/puppiesPage.css";

export default function PuppiesPage({ onNavigate, initialWhere = "Everywhere" }) {
  const [selectedWhere, setSelectedWhere] = useState(initialWhere);
  const [selectedBreed, setSelectedBreed] = useState(null);
  const [selectedSex, setSelectedSex] = useState(null);
  const [activePuppy, setActivePuppy] = useState(null);
  const gridRef = useRef(null);

  useEffect(() => {
    if (initialWhere) {
      setSelectedWhere(initialWhere);
    }
  }, [initialWhere]);

  const hasCustomFilter =
    selectedWhere !== "Everywhere" || selectedBreed !== null || selectedSex !== null;

  const filteredPuppies = useMemo(() => {
    return AVAILABLE_PUPPIES.filter((puppy) => {
      if (selectedWhere && !puppy.where.includes(selectedWhere)) {
        return false;
      }
      if (selectedBreed) {
        const matchesPrimary = puppy.breed === selectedBreed;
        const matchesSecondary = puppy.secondaryBreed === selectedBreed;
        if (!matchesPrimary && !matchesSecondary) return false;
      }
      if (selectedSex === "Boys") {
        if (puppy.sex !== "boy" && puppy.sex !== "both") return false;
      } else if (selectedSex === "Girls") {
        if (puppy.sex !== "girl" && puppy.sex !== "both") return false;
      }
      return true;
    });
  }, [selectedWhere, selectedBreed, selectedSex]);

  const resetFilters = () => {
    setSelectedWhere("Everywhere");
    setSelectedBreed(null);
    setSelectedSex(null);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActivePuppy(null);
    };
    if (activePuppy) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePuppy]);

  useEffect(() => {
    const container = gridRef.current;
    if (!container) return;

    const cards = container.querySelectorAll(".puppy-circle-card");
    cards.forEach((card) => card.classList.remove("is-visible"));

    if (typeof IntersectionObserver === "undefined") {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [filteredPuppies]);

  return (
    <main className="puppies-page">
      {/* ═══ TOP HERO + FILTER + 15 AVAILABLE PUPPIES ═══ */}
      <section className="puppies-catalog-section">
        <div className="puppies-container">
          {/* Header Row: Title & Subcopy on Left, Self-Portrait Sketch Card on Right */}
          <header className="puppies-header">
            <div className="puppies-header-copy">
              <h1 className="puppies-title">Available puppies</h1>
              <p className="puppies-subtitle">
                Every listing shows real photos of the actual puppy. Open a
                profile to see them all, then ask us about them on WhatsApp.
              </p>
            </div>

            <div className="self-portrait-card" aria-hidden="true">
              <span className="portrait-tape" />
              <div className="portrait-sketch-box">
                <svg viewBox="0 0 120 110" fill="none" className="portrait-sketch-svg">
                  {/* Hand-drawn style puppy sketch */}
                  <ellipse cx="40" cy="44" rx="11" ry="18" stroke="#2B160C" strokeWidth="2" strokeDasharray="3 2" fill="#FBF3E4" />
                  <ellipse cx="80" cy="44" rx="11" ry="18" stroke="#2B160C" strokeWidth="2" strokeDasharray="3 2" fill="#FBF3E4" />
                  <circle cx="60" cy="22" r="10" stroke="#2B160C" strokeWidth="2" fill="#FBF3E4" />
                  <circle cx="60" cy="48" r="24" stroke="#2B160C" strokeWidth="2.2" fill="#FFFDF8" />
                  <circle cx="51" cy="44" r="3.2" fill="#2B160C" />
                  <circle cx="50" cy="43" r="1" fill="#FFF" />
                  <circle cx="69" cy="44" r="3.2" fill="#2B160C" />
                  <circle cx="68" cy="43" r="1" fill="#FFF" />
                  <ellipse cx="60" cy="54" rx="9" ry="7" stroke="#2B160C" strokeWidth="1.8" fill="#F9EBD2" />
                  <ellipse cx="60" cy="51.5" rx="3" ry="2" fill="#2B160C" />
                  <path d="M56.5 56 Q60 59 63.5 56" stroke="#2B160C" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M44 72 Q60 80 76 72" stroke="#B85328" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M36 96 Q42 74 60 74 Q78 74 84 96" stroke="#2B160C" strokeWidth="2" fill="none" />
                </svg>
              </div>
              <span className="portrait-caption">self-portrait</span>
            </div>
          </header>

          {/* Interactive Filter Card */}
          <div className="puppies-filter-card" role="region" aria-label="Filter puppies">
            <div className="filter-rows">
              {/* Row 1: where */}
              <div className="filter-row">
                <span className="filter-label">where</span>
                <div className="filter-pills">
                  {FILTER_OPTIONS.where.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`filter-pill ${selectedWhere === option ? "active" : ""}`}
                      onClick={() => setSelectedWhere(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 2: breed */}
              <div className="filter-row">
                <span className="filter-label">breed</span>
                <div className="filter-pills">
                  {FILTER_OPTIONS.breed.map((breed) => (
                    <button
                      key={breed}
                      type="button"
                      className={`filter-pill ${selectedBreed === breed ? "active" : ""}`}
                      onClick={() =>
                        setSelectedBreed((prev) => (prev === breed ? null : breed))
                      }
                    >
                      {breed}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 3: boy or girl */}
              <div className="filter-row">
                <span className="filter-label">boy or girl</span>
                <div className="filter-pills">
                  {FILTER_OPTIONS.sex.map((sex) => (
                    <button
                      key={sex}
                      type="button"
                      className={`filter-pill ${selectedSex === sex ? "active" : ""}`}
                      onClick={() =>
                        setSelectedSex((prev) => (prev === sex ? null : sex))
                      }
                    >
                      {sex}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="filter-meta-bar">
              <p className="puppies-live-count" aria-live="polite">
                {filteredPuppies.length}{" "}
                {filteredPuppies.length === 1 ? "puppy" : "puppies"} looking for a home
              </p>
              {hasCustomFilter && (
                <button
                  type="button"
                  className="filter-reset-btn"
                  onClick={resetFilters}
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          {/* 15 Available Puppies Grid */}
          {filteredPuppies.length > 0 ? (
            <div className="puppies-grid" ref={gridRef}>
              {filteredPuppies.map((puppy, idx) => (
                <button
                  key={puppy.id}
                  type="button"
                  className="puppy-circle-card"
                  style={{ "--stagger-delay": `${(idx % 4) * 75}ms` }}
                  onClick={() => {
                    if (onNavigate) {
                      onNavigate("puppy-detail", puppy.id);
                      return;
                    }
                    setActivePuppy(puppy);
                  }}
                >
                  <div className="puppy-circle-frame">
                    <span className="puppy-ring-deco" aria-hidden="true" />
                    <span className="puppy-sparkle-deco" aria-hidden="true">✦</span>
                    <div className="puppy-photo-mask">
                      <img
                        src={puppy.image}
                        alt={`${puppy.title} - ${puppy.subtitle}`}
                        className="puppy-circle-img"
                        loading="lazy"
                        onError={(e) => {
                          if (e.currentTarget.src !== puppy.fallbackImage) {
                            e.currentTarget.src = puppy.fallbackImage;
                          }
                        }}
                      />
                    </div>
                    <span className="puppy-status-tag">{puppy.badge}</span>
                    {puppy.hasVideo && (
                      <span className="puppy-video-pill">▶ video</span>
                    )}
                  </div>
                  <h2 className="puppy-card-title">{puppy.title}</h2>
                  <p className="puppy-card-subtitle">{puppy.subtitle}</p>
                </button>
              ))}
            </div>
          ) : (
            <div className="puppies-empty-state">
              <p>No puppies match that exact filter combination right now.</p>
              <button
                type="button"
                className="btn-pill filled"
                onClick={resetFilters}
              >
                Show all 15 puppies
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══ ALREADY GONE HOME BAND ═══ */}
      <section className="gone-home-section" id="gone-home">
        <div className="puppies-container">
          <div className="gone-home-header">
            <h2 className="gone-home-heading">Already gone home</h2>
            <p className="gone-home-sub">
              These puppies have found their families.
            </p>
            <a href="#gone-home-gallery" className="btn-pill outlined gone-home-btn">
              See the puppies who&apos;ve gone home
            </a>
          </div>

          <div className="gone-home-grid" id="gone-home-gallery">
            {GONE_HOME_PUPPIES.map((pup) => (
              <div key={pup.id} className="gone-home-card">
                <div className="gone-home-frame">
                  <div className="gone-home-photo-mask">
                    <img
                      src={pup.image}
                      alt={`${pup.name} - ${pup.badge}`}
                      className="gone-home-img"
                      loading="lazy"
                      onError={(e) => {
                        if (e.currentTarget.src !== pup.fallbackImage) {
                          e.currentTarget.src = pup.fallbackImage;
                        }
                      }}
                    />
                  </div>
                  <span className="gone-home-tag">{pup.badge}</span>
                </div>
                <p className="gone-home-name">{pup.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Warm Wave Transition into Dark Espresso Footer */}
        <div className="puppies-footer-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="puppies-wave-svg">
            <path
              d="M0,36 C240,86 480,0 720,42 C960,84 1200,12 1440,48 L1440,90 L0,90 Z"
              fill="#221008"
            />
          </svg>
        </div>
      </section>

      {/* ═══ DARK ESPRESSO FOOTER ═══ */}
      <Footer onNavigate={onNavigate} />

      {/* ═══ PUPPY PROFILE & WHATSAPP ENQUIRY MODAL ═══ */}
      {activePuppy && (
        <div
          className="puppy-modal-backdrop"
          onClick={() => setActivePuppy(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="puppy-modal-title"
        >
          <div
            className="puppy-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="puppy-modal-close"
              onClick={() => setActivePuppy(null)}
              aria-label="Close puppy profile"
            >
              ×
            </button>
            <div className="puppy-modal-photo-wrap">
              <img
                src={activePuppy.image}
                alt={activePuppy.title}
                className="puppy-modal-img"
                onError={(e) => {
                  if (e.currentTarget.src !== activePuppy.fallbackImage) {
                    e.currentTarget.src = activePuppy.fallbackImage;
                  }
                }}
              />
              {activePuppy.hasVideo && (
                <span className="puppy-modal-video-note">▶ Video available on WhatsApp</span>
              )}
            </div>
            <div className="puppy-modal-body">
              <span className="puppy-modal-badge">{activePuppy.badge}</span>
              <h3 id="puppy-modal-title" className="puppy-modal-title">
                {activePuppy.title}
              </h3>
              <p className="puppy-modal-subtitle">{activePuppy.subtitle}</p>
              <div className="puppy-modal-tags">
                <span className="modal-tag">{activePuppy.breed}</span>
                {activePuppy.secondaryBreed && (
                  <span className="modal-tag">{activePuppy.secondaryBreed}</span>
                )}
                {activePuppy.where
                  .filter((w) => w !== "Everywhere")
                  .map((w) => (
                    <span key={w} className="modal-tag">
                      {w}
                    </span>
                  ))}
              </div>
              <a
                href="https://api.whatsapp.com/send/?phone=919898124987&text=Hi+Insta+Biz+Web%2C+I%27d+like+to+discuss+a+project.&type=phone_number&app_absent=0"
                target="_blank"
                rel="noreferrer"
                className="btn-pill filled puppy-modal-wa-btn"
              >
                Ask about {activePuppy.title} on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
