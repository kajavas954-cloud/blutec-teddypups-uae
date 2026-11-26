import React, { useState, useEffect } from "react";
import maxPhoto from "../assets/puppy-max.jpg";
import { AVAILABLE_PUPPIES } from "../data/puppiesData.js";
import Footer from "./Footer.jsx";
import "../styles/puppyDetailPage.css";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send/?phone=919898124987&text=Hi+Insta+Biz+Web%2C+I%27d+like+to+discuss+a+project.&type=phone_number&app_absent=0";

export default function PuppyDetailPage({ onNavigate, puppyId = "max-maltipoo" }) {
  const [currentPuppyId, setCurrentPuppyId] = useState(puppyId);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    area: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (puppyId) {
      setCurrentPuppyId(puppyId);
    }
  }, [puppyId]);

  // Find current puppy object or fallback to Max
  const currentIndex = AVAILABLE_PUPPIES.findIndex((p) => p.id === currentPuppyId);
  const validIndex = currentIndex >= 0 ? currentIndex : 0;
  const puppy = AVAILABLE_PUPPIES[validIndex];

  // Derive previous and next puppy
  const prevIndex = (validIndex - 1 + AVAILABLE_PUPPIES.length) % AVAILABLE_PUPPIES.length;
  const nextIndex = (validIndex + 1) % AVAILABLE_PUPPIES.length;
  const prevPuppy = AVAILABLE_PUPPIES[prevIndex];
  const nextPuppy = AVAILABLE_PUPPIES[nextIndex];

  // Update default message when puppy changes
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      message: `Hi! I'd love to know more about ${puppy.title} (${puppy.breed}).`,
    }));
    setActiveMediaIndex(0);
  }, [puppy.id, puppy.title, puppy.breed]);

  // Main photo source
  const puppyPhoto = puppy.id === "max-maltipoo" ? maxPhoto : (puppy.image || puppy.fallbackImage);

  const mediaList = [
    { type: "image", src: puppyPhoto, alt: `${puppy.title} puppy` },
    { type: "video", src: puppyPhoto, alt: `${puppy.title} video preview` },
  ];

  const handlePrevMedia = () => {
    setActiveMediaIndex((prev) => (prev === 0 ? mediaList.length - 1 : prev - 1));
  };

  const handleNextMedia = () => {
    setActiveMediaIndex((prev) => (prev === mediaList.length - 1 ? 0 : prev + 1));
  };

  const scrollToEnquiry = () => {
    const el = document.getElementById("enquiry-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const goToPuppy = (targetId) => {
    setCurrentPuppyId(targetId);
    if (onNavigate) {
      onNavigate("puppy-detail", targetId);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Derive age display
  let ageDisplay = "3 months";
  if (puppy.subtitle) {
    const parts = puppy.subtitle.split("·");
    const foundAge = parts.find((p) => p.includes("month"));
    if (foundAge) ageDisplay = foundAge.trim();
  }

  // Derive sex display
  const sexDisplay =
    puppy.sex === "boy" ? "Boy" : puppy.sex === "girl" ? "Girl" : "Boy & girl";

  // Derive where display
  const whereDisplay = puppy.where && puppy.where.includes("Imported")
    ? "Imported for you"
    : "Puppies in Dubai";

  return (
    <main className="pdp-page">
      {/* Decorative vertical bookmark ribbon hanging down on left */}
      <div className="pdp-left-ribbon" aria-hidden="true" />

      <div className="pdp-container">
        {/* ── Breadcrumbs ────────────────────────────────────────── */}
        <nav className="pdp-breadcrumbs" aria-label="Breadcrumbs">
          <button
            type="button"
            className="pdp-crumb-link"
            onClick={() => onNavigate && onNavigate("puppies")}
          >
            Available puppies
          </button>
          <span className="pdp-crumb-sep">/</span>
          <span className="pdp-crumb-current">{puppy.title}</span>
        </nav>

        {/* ═══ SECTION 1 — HELLO, IT'S ME ══════════════════════════ */}
        <div className="pdp-section-badge">
          <span className="pdp-badge-num">1</span>
          <span>hello, it's me</span>
        </div>

        <div className="pdp-showcase-grid">
          {/* Left: Media Stack */}
          <div className="pdp-media-column">
            <div className="pdp-photo-frame-stack">
              <img
                src={mediaList[activeMediaIndex].src}
                alt={mediaList[activeMediaIndex].alt}
                className="pdp-main-photo"
                onError={(e) => {
                  if (puppy.fallbackImage && e.currentTarget.src !== puppy.fallbackImage) {
                    e.currentTarget.src = puppy.fallbackImage;
                  }
                }}
              />

              <button
                type="button"
                className="pdp-photo-nav-btn pdp-nav-prev"
                onClick={handlePrevMedia}
                aria-label="Previous photo"
              >
                ‹
              </button>

              <button
                type="button"
                className="pdp-photo-nav-btn pdp-nav-next"
                onClick={handleNextMedia}
                aria-label="Next photo"
              >
                ›
              </button>

              <div className="pdp-photo-counter-pill">
                {activeMediaIndex + 1}/{mediaList.length}
              </div>
            </div>

            {/* Thumbnail selector row */}
            <div className="pdp-thumbs-row">
              <div
                className={`pdp-thumb-item ${activeMediaIndex === 0 ? "active" : ""}`}
                onClick={() => setActiveMediaIndex(0)}
              >
                <img
                  src={puppyPhoto}
                  alt={`${puppy.title} thumbnail`}
                  className="pdp-thumb-img"
                  onError={(e) => {
                    if (puppy.fallbackImage && e.currentTarget.src !== puppy.fallbackImage) {
                      e.currentTarget.src = puppy.fallbackImage;
                    }
                  }}
                />
              </div>
              <div
                className={`pdp-thumb-item ${activeMediaIndex === 1 ? "active" : ""}`}
                onClick={() => setActiveMediaIndex(1)}
              >
                <img
                  src={puppyPhoto}
                  alt={`${puppy.title} video preview`}
                  className="pdp-thumb-img"
                  onError={(e) => {
                    if (puppy.fallbackImage && e.currentTarget.src !== puppy.fallbackImage) {
                      e.currentTarget.src = puppy.fallbackImage;
                    }
                  }}
                />
                <span className="pdp-thumb-play-icon" aria-hidden="true">▶</span>
              </div>
            </div>
          </div>

          {/* Right: Info Cards */}
          <div className="pdp-info-column">
            {/* Card 1: Puppy Bio */}
            <div className="pdp-bio-card">
              {/* Grommet / Hole punch in top-left */}
              <div className="pdp-card-grommet" aria-hidden="true" />

              {/* Poodle Mascot on Top Border */}
              <div className="pdp-card-mascot-wrap" aria-hidden="true">
                <span className="pdp-mascot-speech">hm?</span>
                <svg className="pdp-mascot-svg" viewBox="0 0 70 65" fill="none">
                  {/* Fluffy ears */}
                  <ellipse cx="18" cy="22" rx="9" ry="14" fill="#E3A557" stroke="#2B160C" strokeWidth="2.2" />
                  <ellipse cx="52" cy="22" rx="9" ry="14" fill="#E3A557" stroke="#2B160C" strokeWidth="2.2" />
                  {/* Head puff */}
                  <circle cx="35" cy="12" r="8" fill="#E3A557" stroke="#2B160C" strokeWidth="2" />
                  {/* Face */}
                  <circle cx="35" cy="30" r="18" fill="#F4C276" stroke="#2B160C" strokeWidth="2.2" />
                  {/* Eyes */}
                  <circle cx="28" cy="27" r="2.8" fill="#2B160C" />
                  <circle cx="27" cy="26" r="0.9" fill="#FFFFFF" />
                  <circle cx="42" cy="27" r="2.8" fill="#2B160C" />
                  <circle cx="41" cy="26" r="0.9" fill="#FFFFFF" />
                  {/* Blush */}
                  <ellipse cx="23" cy="33" rx="3.2" ry="1.8" fill="#E9917A" opacity="0.6" />
                  <ellipse cx="47" cy="33" rx="3.2" ry="1.8" fill="#E9917A" opacity="0.6" />
                  {/* Snout */}
                  <ellipse cx="35" cy="36" rx="7.5" ry="5.5" fill="#FCEAD0" stroke="#2B160C" strokeWidth="1.6" />
                  <ellipse cx="35" cy="34" rx="2.5" ry="1.8" fill="#2B160C" />
                  <path d="M32.5 37.5 Q35 40 37.5 37.5" stroke="#2B160C" strokeWidth="1.5" strokeLinecap="round" />
                  {/* Front paws on rim */}
                  <ellipse cx="25" cy="56" rx="7" ry="5" fill="#F4C276" stroke="#2B160C" strokeWidth="2" />
                  <ellipse cx="45" cy="56" rx="7" ry="5" fill="#F4C276" stroke="#2B160C" strokeWidth="2" />
                </svg>
              </div>

              <div className="pdp-status-pill">
                <span>🐾</span>
                <span>Available</span>
              </div>

              <h1 className="pdp-bio-title">{puppy.title}</h1>
              <p className="pdp-bio-breed-sub">{puppy.breed}</p>

              {/* 2x2 Meta Attributes */}
              <div className="pdp-meta-grid">
                <div className="pdp-meta-item">
                  <span className="pdp-meta-label">Breed</span>
                  <span className="pdp-meta-val">{puppy.breed}</span>
                </div>
                <div className="pdp-meta-item">
                  <span className="pdp-meta-label">Boy or girl</span>
                  <span className="pdp-meta-val">{sexDisplay}</span>
                </div>
                <div className="pdp-meta-item">
                  <span className="pdp-meta-label">Age</span>
                  <span className="pdp-meta-val">{ageDisplay}</span>
                </div>
                <div className="pdp-meta-item">
                  <span className="pdp-meta-label">Where</span>
                  <span className="pdp-meta-val">{whereDisplay}</span>
                </div>
              </div>

              <div className="pdp-actions-wrap">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="pdp-btn-whatsapp"
                >
                  Ask about {puppy.title} on WhatsApp
                </a>
                <button
                  type="button"
                  className="pdp-btn-enquiry"
                  onClick={scrollToEnquiry}
                >
                  Send an enquiry
                </button>
              </div>
            </div>

            {/* Card 2: What comes with Puppy */}
            <div className="pdp-checklist-card">
              <div className="pdp-section-badge" style={{ marginBottom: "12px" }}>
                <span className="pdp-badge-num">2</span>
                <span>what comes with {puppy.title}</span>
              </div>

              <h2 className="pdp-checklist-title">Every Teddy Pup comes</h2>

              <ul className="pdp-checklist-items">
                <li className="pdp-checklist-item">
                  <span className="pdp-check-icon">✓</span>
                  <span>Vaccinated</span>
                </li>
                <li className="pdp-checklist-item">
                  <span className="pdp-check-icon">✓</span>
                  <span>Dewormed</span>
                </li>
                <li className="pdp-checklist-item">
                  <span className="pdp-check-icon">✓</span>
                  <span>Verified health certificate from licensed vets</span>
                </li>
                <li className="pdp-checklist-item">
                  <span className="pdp-check-icon">✓</span>
                  <span>Thoroughly checked before joining your family</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ═══ SECTION 3 — THE WAY HOME ═════════════════════════════ */}
        <section className="pdp-timeline-section">
          <div className="pdp-section-badge">
            <span className="pdp-badge-num">3</span>
            <span>the way home</span>
          </div>

          <h2 className="pdp-timeline-heading">Coming home from abroad</h2>

          <div className="pdp-timeline-track">
            {/* Step 1 */}
            <div className="pdp-timeline-step">
              <div className="pdp-step-header">
                <div className="pdp-step-circle">1</div>
                <div className="pdp-step-paws">🐾 🐾 🐾 🐾 🐾 🐾</div>
              </div>
              <h3 className="pdp-step-title">Reserve your puppy</h3>
              <p className="pdp-step-desc">
                Tell us which puppy has captured your heart.
              </p>
            </div>

            {/* Step 2 */}
            <div className="pdp-timeline-step">
              <div className="pdp-step-header">
                <div className="pdp-step-circle">2</div>
                <div className="pdp-step-paws">🐾 🐾 🐾 🐾 🐾 🐾</div>
              </div>
              <h3 className="pdp-step-title">Personalized consultation</h3>
              <p className="pdp-step-desc">
                We finalize details with you and share updates on your puppy's journey.
              </p>
            </div>

            {/* Step 3 */}
            <div className="pdp-timeline-step">
              <div className="pdp-step-header">
                <div className="pdp-step-circle">3</div>
                <div className="pdp-step-paws">🐾 🐾 🐾 🐾 🐾 🐾</div>
              </div>
              <h3 className="pdp-step-title">Import and arrival</h3>
              <p className="pdp-step-desc">
                We manage health checks, travel arrangements, and documentation.
              </p>
            </div>

            {/* Step 4 */}
            <div className="pdp-timeline-step">
              <div className="pdp-step-header">
                <div className="pdp-step-circle">4</div>
              </div>
              <h3 className="pdp-step-title">Welcome home</h3>
              <p className="pdp-step-desc">
                We help your new puppy settle in and ensure a smooth transition into your home.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ SECTION 4 — ASK ABOUT PUPPY FORM ═════════════════════ */}
        <section className="pdp-form-card" id="enquiry-form">
          {/* Paw Stamp in Top Right */}
          <div className="pdp-form-stamp" aria-hidden="true">
            🐾
          </div>

          <div className="pdp-section-badge">
            <span className="pdp-badge-num">4</span>
            <span>dear TeddyPups...</span>
          </div>

          <h2 className="pdp-form-title">Ask about {puppy.title}</h2>
          <p className="pdp-form-sub">
            Leave your details and our team will get back to you promptly — or
            message us on WhatsApp for the quickest reply.
          </p>

          {submitted && (
            <div className="pdp-form-success">
              ✓ Thank you! Your enquiry about {puppy.title} has been received. Our team will contact you shortly.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="pdp-form-grid">
              <div className="pdp-field-group">
                <label className="pdp-field-label">Your name *</label>
                <input
                  type="text"
                  required
                  className="pdp-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="pdp-field-group">
                <label className="pdp-field-label">Phone or WhatsApp *</label>
                <input
                  type="tel"
                  required
                  className="pdp-input"
                  placeholder="+91 98981 24987"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                <span className="pdp-helper-text">With country code, e.g. +971 50 123 4567</span>
              </div>

              <div className="pdp-field-group">
                <label className="pdp-field-label">Email (optional)</label>
                <input
                  type="email"
                  className="pdp-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="pdp-field-group">
                <label className="pdp-field-label">Your area (optional)</label>
                <input
                  type="text"
                  className="pdp-input"
                  placeholder="e.g. Dubai Marina"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                />
              </div>

              <div className="pdp-field-group full-width">
                <label className="pdp-field-label">Message (optional)</label>
                <textarea
                  className="pdp-input pdp-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
            </div>

            <button type="submit" className="pdp-btn-submit">
              Send enquiry
            </button>
          </form>
        </section>

        {/* ═══ SECTION 5 — SIBLING NAVIGATION ══════════════════════ */}
        <div className="pdp-sibling-nav-row">
          <div
            className="pdp-sibling-card prev"
            onClick={() => goToPuppy(prevPuppy.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") goToPuppy(prevPuppy.id);
            }}
          >
            <div className="pdp-sibling-thumb-arch">
              <img
                src={prevPuppy.id === "max-maltipoo" ? maxPhoto : (prevPuppy.fallbackImage || prevPuppy.image)}
                alt={prevPuppy.title}
                className="pdp-sibling-thumb-img"
                onError={(e) => {
                  if (prevPuppy.fallbackImage && e.currentTarget.src !== prevPuppy.fallbackImage) {
                    e.currentTarget.src = prevPuppy.fallbackImage;
                  }
                }}
              />
            </div>
            <div className="pdp-sibling-text-col">
              <span className="pdp-sibling-label">Previous pup</span>
              <span className="pdp-sibling-title">{prevPuppy.title}</span>
            </div>
          </div>

          <div
            className="pdp-sibling-card next"
            onClick={() => goToPuppy(nextPuppy.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") goToPuppy(nextPuppy.id);
            }}
          >
            <div className="pdp-sibling-text-col">
              <span className="pdp-sibling-label">Next pup</span>
              <span className="pdp-sibling-title">{nextPuppy.title}</span>
            </div>
            <div className="pdp-sibling-thumb-arch">
              <img
                src={nextPuppy.id === "max-maltipoo" ? maxPhoto : (nextPuppy.fallbackImage || nextPuppy.image)}
                alt={nextPuppy.title}
                className="pdp-sibling-thumb-img"
                onError={(e) => {
                  if (nextPuppy.fallbackImage && e.currentTarget.src !== nextPuppy.fallbackImage) {
                    e.currentTarget.src = nextPuppy.fallbackImage;
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ═══ Wave transition into Dark Footer ════════════════════ */}
      <div className="pdp-footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path
            d="M0,36 C240,86 480,0 720,42 C960,84 1200,12 1440,48 L1440,90 L0,90 Z"
            fill="#221008"
          />
        </svg>
      </div>

      <Footer onNavigate={onNavigate} />
    </main>
  );
}
