import React, { useState, useMemo } from "react";
import { FAQ_DATA } from "../data/faqData.js";
import Footer from "../components/Footer.jsx";
import "../styles/faqPage.css";

// Decorative Pushpin Component
function PushPin({ color = "#E25A47" }) {
  return (
    <svg viewBox="0 0 24 30" className="faq-pin-svg" aria-hidden="true">
      {/* Pin head shadow */}
      <ellipse cx="12" cy="27" rx="4" ry="2" fill="rgba(0,0,0,0.22)" />
      {/* Pin needle */}
      <line x1="12" y1="16" x2="12" y2="26" stroke="#4A3022" strokeWidth="1.8" strokeLinecap="round" />
      {/* Pin round head */}
      <circle cx="12" cy="11" r="7.5" fill={color} stroke="#2B160C" strokeWidth="1.6" />
      {/* Pin 3D highlight */}
      <circle cx="9.8" cy="8.8" r="2.2" fill="#FFFFFF" opacity="0.65" />
    </svg>
  );
}

// Sitting Mascot with circular "?" bubble
function SniffMascot() {
  return (
    <div className="faq-mascot-container">
      <div className="faq-mascot-bubble">
        <span className="faq-bubble-mark">?</span>
      </div>
      <svg viewBox="0 0 120 120" className="faq-sniff-mascot-svg" aria-hidden="true">
        {/* Tail */}
        <circle cx="28" cy="74" r="10" fill="#EDB366" stroke="#2B160C" strokeWidth="2.4" />
        {/* Body */}
        <ellipse cx="62" cy="82" rx="26" ry="19" fill="#F4C276" stroke="#2B160C" strokeWidth="2.6" />
        {/* Paws */}
        <rect x="42" y="94" width="8" height="18" rx="4" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
        <rect x="54" y="94" width="8" height="18" rx="4" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
        <rect x="68" y="94" width="8" height="18" rx="4" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
        <rect x="80" y="94" width="8" height="18" rx="4" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
        {/* Collar & Heart */}
        <path d="M 68 64 Q 82 68 90 62" stroke="#A34325" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="82" cy="70" r="4" fill="#E8B458" stroke="#2B160C" strokeWidth="1.6" />
        {/* Fluffy Ears */}
        <ellipse cx="60" cy="42" rx="9" ry="15" fill="#EDB366" stroke="#2B160C" strokeWidth="2.4" />
        <ellipse cx="102" cy="42" rx="9" ry="15" fill="#EDB366" stroke="#2B160C" strokeWidth="2.4" />
        {/* Topknot */}
        <circle cx="81" cy="18" r="9.5" fill="#EDB366" stroke="#2B160C" strokeWidth="2.2" />
        {/* Head */}
        <circle cx="81" cy="42" r="21" fill="#F4C276" stroke="#2B160C" strokeWidth="2.6" />
        {/* Curious Tilted Eyes */}
        <circle cx="73" cy="38" r="3.4" fill="#2B160C" />
        <circle cx="72" cy="37" r="1.1" fill="#FFFFFF" />
        <circle cx="89" cy="38" r="3.4" fill="#2B160C" />
        <circle cx="88" cy="37" r="1.1" fill="#FFFFFF" />
        {/* Snout */}
        <ellipse cx="81" cy="47" rx="8.5" ry="6.5" fill="#FCEAD0" stroke="#2B160C" strokeWidth="1.8" />
        <ellipse cx="81" cy="44.5" rx="3" ry="2.2" fill="#2B160C" />
        <path d="M 78 49 Q 81 51.5 84 49" stroke="#2B160C" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function FAQPage({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [openIds, setOpenIds] = useState(new Set()); // All notes collapsed by default (matching Image 1)

  const toggleNote = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Filter notes based on user query
  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return FAQ_DATA;
    return FAQ_DATA.filter((item) => {
      const inQuestion = item.question.toLowerCase().includes(q);
      const inAnswer = item.answer.toLowerCase().includes(q);
      const inKeywords = item.keywords.some((kw) => kw.toLowerCase().includes(q));
      return inQuestion || inAnswer || inKeywords;
    });
  }, [searchQuery]);

  return (
    <main className="faq-page">
      {/* ━━━ Header & Corkboard Section ━━━ */}
      <section className="faq-board-section">
        {/* Cream scalloped cloud edge divider from navbar matching Image 1 */}
        <div className="faq-scallop-cloud-trim" aria-hidden="true" />

        <div className="faq-layout-container">
          {/* ━━━ Left Column: Sniff out a question sidebar ━━━ */}
          <aside className="faq-sidebar">
            <h1 className="faq-page-heading">
              <span className="faq-heading-word">Questions</span>
              <span className="faq-heading-word">&amp; answers</span>
            </h1>
            <p className="faq-page-subtitle">
              Can't find what you're looking for? Message us on WhatsApp — our team is available 24/7.
            </p>

            {/* "sniff out a question" handwritten label */}
            <p className="faq-sniff-label">sniff out a question</p>

            {/* Pill Search Input */}
            <div className="faq-search-wrap">
              <span className="faq-search-icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" className="faq-search-svg" width="18" height="18">
                  <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="#2B160C" strokeWidth="2.2" />
                  <line x1="13" y1="13" x2="18" y2="18" stroke="#2B160C" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </span>
              <input
                type="text"
                className="faq-search-input"
                placeholder="delivery, Korea, vaccinated..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search questions"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="faq-search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Dynamic Notes Counter (Plain text as in Image 1) */}
            <div className="faq-notes-counter">
              {filteredNotes.length}{" "}
              {filteredNotes.length === 1 ? "note" : "notes"} on the board
            </div>

            {/* Mascot with Question Bubble */}
            <SniffMascot />

            {/* Ask Your Own Question Button (Vibrant WhatsApp Green as requested) */}
            <div className="faq-ask-btn-wrap">
              <a
                href="https://api.whatsapp.com/send/?phone=919898124987&text=Hi+Insta+Biz+Web%2C+I%27d+like+to+discuss+a+project.&type=phone_number&app_absent=0"
                target="_blank"
                rel="noreferrer"
                className="faq-whatsapp-cta-btn"
              >
                <span>Ask your own question</span>
                <span className="faq-whatsapp-bubble">💬</span>
              </a>
            </div>
          </aside>

          {/* ━━━ Right Column: Corkboard with Pinned Notes ━━━ */}
          <section className="faq-corkboard-frame" aria-label="Corkboard FAQ Notes">
            <div className="faq-corkboard-surface">
              {filteredNotes.length === 0 ? (
                <div className="faq-empty-state">
                  <span className="faq-empty-paw">🐾</span>
                  <p className="faq-empty-text">
                    No notes found matching "{searchQuery}".
                  </p>
                  <button
                    type="button"
                    className="faq-reset-search-btn"
                    onClick={() => setSearchQuery("")}
                  >
                    Show all 9 notes
                  </button>
                </div>
              ) : (
                <div className="faq-notes-grid">
                  {filteredNotes.map((item, idx) => {
                    const isOpen = openIds.has(item.id);
                    // Slight organic staggered margin lefts matching Image 1
                    const staggerLeft = idx % 3 === 0 ? "3%" : idx % 3 === 1 ? "6%" : "1%";
                    const noteWidth = idx % 3 === 0 ? "95%" : idx % 3 === 1 ? "92%" : "97%";

                    return (
                      <article
                        key={item.id}
                        className={`faq-note-card ${isOpen ? "is-expanded" : ""}`}
                        style={{
                          transform: `rotate(${item.rotation || "0deg"})`,
                          marginLeft: staggerLeft,
                          width: noteWidth,
                          animationDelay: `${idx * 0.06}s`
                        }}
                      >
                        {/* Colored Pushpin at top center */}
                        <div className="faq-note-pin">
                          <PushPin color={item.pinColor} />
                        </div>

                        {/* Interactive Note Header (Question) */}
                        <button
                          type="button"
                          className="faq-note-header"
                          onClick={() => toggleNote(item.id)}
                          aria-expanded={isOpen}
                        >
                          <h3 className="faq-note-question">{item.question}</h3>
                          <span className={`faq-note-chevron ${isOpen ? "open" : ""}`} aria-hidden="true">
                            <svg viewBox="0 0 16 10" width="16" height="10" className="faq-chevron-svg">
                              <path
                                d="M 2 2 L 8 8 L 14 2"
                                fill="none"
                                stroke="#5A321A"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </button>

                        {/* Expandable Note Body (Answer) */}
                        <div className={`faq-note-body ${isOpen ? "is-open" : ""}`}>
                          <div className="faq-note-content">
                            <p className="faq-note-answer">{item.answer}</p>
                          </div>
                        </div>

                        {/* Folded Bottom-Right Paper Corner with outline matching Image 1 */}
                        <div className="faq-note-corner-fold" aria-hidden="true">
                          <svg viewBox="0 0 22 22" width="22" height="22">
                            <path d="M 0 22 L 22 0 L 22 22 Z" fill="#F4E4C8" stroke="#2B160C" strokeWidth="1.6" />
                            <path d="M 0 22 L 22 0" stroke="#2B160C" strokeWidth="1.6" />
                          </svg>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Seamless dark wave into espresso footer */}
        <div className="faq-footer-wave-wrap" aria-hidden="true">
          <svg
            viewBox="0 0 1440 85"
            preserveAspectRatio="none"
            className="faq-footer-wave-svg"
          >
            <path
              d="M 0,35 C 240,75 480,10 720,45 C 960,78 1200,15 1440,38 L 1440,85 L 0,85 Z"
              fill="#221008"
            />
          </svg>
        </div>
      </section>

      {/* ━━━ Full Standalone Footer ━━━ */}
      <Footer onNavigate={onNavigate} />
    </main>
  );
}
