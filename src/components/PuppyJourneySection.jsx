import React, { useEffect, useRef, useState } from "react";
import logoImg from "../assets/logo.webp";
import "../styles/puppyJourney.css";

const stepsData = [
  {
    num: 1,
    title: "Choose your breed",
    desc: "Select your preferred breed or tell us what you're looking for. We'll guide you based on availability and your lifestyle.",
  },
  {
    num: 2,
    title: "Get photos & details",
    desc: "Our team will share real photos, health details, and all necessary information directly on WhatsApp.",
  },
  {
    num: 3,
    title: "Secure & safe delivery",
    desc: "Once confirmed, we handle everything professionally and ensure your puppy reaches you safely and stress-free.",
  },
];

const breedChips = ["Maltipoo", "Pomeranian", "Poodle", "Cavapoo", "Shih Tzu"];

export default function PuppyJourneySection({ onNavigate }) {
  const [activeStep, setActiveStep] = useState(1);
  const [selectedBreed, setSelectedBreed] = useState(null);
  const [isTyping, setIsTyping] = useState(true);
  const [replyVisible, setReplyVisible] = useState(false);
  const [customNote, setCustomNote] = useState(null);
  const stepRefs = useRef([]);
  const typingTimerRef = useRef(null);

  const triggerTypingSequence = () => {
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    setIsTyping(true);
    setReplyVisible(false);
    typingTimerRef.current = setTimeout(() => {
      setIsTyping(false);
      setReplyVisible(true);
    }, 950);
  };

  useEffect(() => {
    triggerTypingSequence();
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, [activeStep]);

  // Subtle ambient real-time "typing..." indicator pulse when idle on a step
  useEffect(() => {
    let hideTimer = null;
    const interval = setInterval(() => {
      setIsTyping(true);
      hideTimer = setTimeout(() => setIsTyping(false), 1600);
    }, 4500);
    return () => {
      clearInterval(interval);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [activeStep]);

  useEffect(() => {
    let rafId = null;

    const updateActiveStep = () => {
      // Target reading line ~42% down the viewport
      const targetY = window.innerHeight * 0.42;
      let closestStep = 1;
      let minDist = Infinity;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetY);
        if (dist < minDist) {
          minDist = dist;
          closestStep = stepsData[idx].num;
        }
      });

      setActiveStep(closestStep);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveStep);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateActiveStep();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleStepClick = (num) => {
    setCustomNote(null);
    if (num === activeStep) {
      triggerTypingSequence();
    } else {
      setActiveStep(num);
    }
    const el = stepRefs.current[num - 1];
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.28;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleBreedClick = (breed) => {
    setSelectedBreed(breed);
    setCustomNote(null);
    setActiveStep(2);
  };

  const handleQuickHello = () => {
    setCustomNote("Hi! Can I see available teacup puppies today?");
    triggerTypingSequence();
  };

  return (
    <section className="journey-section" id="journey">
      <div className="journey-inner">
        {/* Left-Aligned Section Header */}
        <div className="journey-header">
          <h2 className="journey-heading">Your puppy journey</h2>
          <p className="journey-sub">
            A premium, step-by-step concierge experience. We make adoption
            simple, secure, and purely joyful.
          </p>
        </div>

        {/* 2-Column Sticky Area (Phone sticks ONLY across Steps 1 to 3) */}
        <div className="journey-steps-grid">
          {/* Left Column: Steps 1, 2, 3 */}
          <div className="journey-steps-col">
            {stepsData.map((step, idx) => {
              const isActive = activeStep === step.num;
              return (
                <div
                  key={step.num}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  className={`journey-step ${isActive ? "active" : "inactive"}`}
                  onClick={() => handleStepClick(step.num)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleStepClick(step.num);
                    }
                  }}
                >
                  <div className="journey-step-num">{step.num}</div>
                  <div className="journey-step-text">
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Tilted WhatsApp Phone + Puppy Mascot */}
          <div className="journey-phone-col">
            <div className="journey-phone-sticky">
              <div className="phone-stage">
                {/* Target anchor for single moving mascot */}
                <div
                  id="mascot-anchor-journey"
                  className="phone-mascot-wrap anchor-only"
                  data-step={activeStep}
                  aria-hidden="true"
                />

                {/* Tilted iPhone Smartphone Mockup */}
                <div className="phone-frame">
                  <div className="phone-side-btn phone-side-btn-left-top" aria-hidden="true" />
                  <div className="phone-side-btn phone-side-btn-left-bot" aria-hidden="true" />
                  <div className="phone-side-btn phone-side-btn-right" aria-hidden="true" />

                  <div className="phone-screen">
                    {/* iPhone Status Bar + Dynamic Island */}
                    <div className="phone-statusbar" aria-hidden="true">
                      <span className="phone-time">9:41</span>
                      <div className="phone-dynamic-island">
                        <span className="phone-speaker" />
                        <span className="phone-camera" />
                      </div>
                      <div className="phone-signals">
                        <span className="sig-bars">
                          <i /><i /><i /><i />
                        </span>
                        <span className="sig-battery">
                          <i />
                        </span>
                      </div>
                    </div>

                    {/* White Top Header */}
                    <div className="phone-header">
                      <img
                        src={logoImg}
                        alt="TeddyPups U.A.E."
                        className="chat-avatar-img"
                      />
                      <div className="chat-info">
                        <span className="chat-name">TeddyPups U.A.E.</span>
                        <span className={`chat-status ${isTyping ? "is-typing" : ""}`}>
                          {isTyping ? "typing..." : "online"}
                        </span>
                      </div>
                    </div>

                    {/* Chat Body with Paw Watermark Pattern */}
                    <div className="phone-body">
                      <div className="paw-bg" aria-hidden="true">
                        {Array.from({ length: 24 }).map((_, i) => (
                          <span key={i} className="paw-print">🐾</span>
                        ))}
                      </div>

                      {/* Step 1 Chat State */}
                      {activeStep === 1 && (
                        <div className="chat-state" key="step-1">
                          <div className="chat-bubble outgoing">
                            {customNote ||
                              "Hi TeddyPups! I'd love to know more about your puppies."}
                          </div>
                          {replyVisible && (
                            <div className="chat-bubble incoming">
                              <p>
                                Select your preferred breed or tell us what you&apos;re
                                looking for. We&apos;ll guide you based on availability
                                and your lifestyle.
                              </p>
                              <div className="breed-chips">
                                {breedChips.map((breed) => (
                                  <button
                                    key={breed}
                                    type="button"
                                    className={`breed-chip ${
                                      selectedBreed === breed ? "selected" : ""
                                    }`}
                                    onClick={() => handleBreedClick(breed)}
                                  >
                                    {breed}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Step 2 Chat State */}
                      {activeStep === 2 && (
                        <div className="chat-state" key="step-2">
                          <div className="chat-photo-grid">
                            <div className="chat-photo-card">
                              <img
                                src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=300&q=80"
                                alt="Maltipoo puppy"
                              />
                              <span>{selectedBreed || "Maltipoo"}</span>
                            </div>
                            <div className="chat-photo-card">
                              <img
                                src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=300&q=80"
                                alt="Teacup puppy"
                              />
                              <span>Health &amp; Video</span>
                            </div>
                          </div>
                          {replyVisible && (
                            <div className="chat-bubble incoming">
                              Our team will share real photos, health details, and all
                              necessary information directly on WhatsApp.
                            </div>
                          )}
                        </div>
                      )}

                      {/* Step 3 Chat State */}
                      {activeStep === 3 && (
                        <div className="chat-state" key="step-3">
                          {replyVisible && (
                            <div className="chat-bubble incoming delivery-card">
                              <svg
                                className="delivery-route-svg"
                                viewBox="0 0 220 74"
                                fill="none"
                                aria-hidden="true"
                              >
                                {/* Start Paw Dot */}
                                <circle cx="24" cy="46" r="11" fill="#F2C572" stroke="#2B160C" strokeWidth="2" />
                                <text x="24" y="50" textAnchor="middle" fontSize="11">🐾</text>

                                {/* Dashed Route Curve */}
                                <path
                                  d="M 38 44 Q 110 8 178 44"
                                  stroke="#9C4318"
                                  strokeWidth="2.4"
                                  strokeDasharray="5 5"
                                  strokeLinecap="round"
                                />
                                {/* Small heart/check midpoint */}
                                <circle cx="109" cy="24" r="7" fill="#FFFFFF" stroke="#9C4318" strokeWidth="1.8" />
                                <path d="M 106 24 L 108.5 26.5 L 113 21.5" stroke="#198754" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

                                {/* Destination House */}
                                <path
                                  d="M 178 38 L 195 24 L 212 38 V 58 H 178 Z"
                                  fill="#F8E1B4"
                                  stroke="#2B160C"
                                  strokeWidth="2.2"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M 174 40 L 195 22 L 216 40"
                                  stroke="#9C4318"
                                  strokeWidth="2.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <rect x="191" y="45" width="8" height="13" rx="1.5" fill="#9C4318" />
                              </svg>
                              <p>
                                Once confirmed, we handle everything professionally and
                                ensure your puppy reaches you safely and stress-free.
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Real-time WhatsApp typing indicator */}
                      <div
                        className={`typing-indicator-wrap ${isTyping ? "visible" : ""}`}
                        aria-live="polite"
                        aria-label="TeddyPups is typing"
                      >
                        <div className="typing-bubble">
                          <span className="typing-dots" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Input Bar */}
                    <div className="phone-input">
                      <button
                        type="button"
                        className="phone-input-placeholder"
                        onClick={handleQuickHello}
                      >
                        Say hello on WhatsApp
                      </button>
                      <a
                        href="https://api.whatsapp.com/send/?phone=919898124987&text=Hi+Insta+Biz+Web%2C+I%27d+like+to+discuss+a+project.&type=phone_number&app_absent=0"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="send-btn"
                        aria-label="Say hello on WhatsApp"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M5 12H19M19 12L13 6M19 12L13 18"
                            stroke="#FFFFFF"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </div>

                    {/* iPhone Bottom Home Indicator */}
                    <div className="phone-home-bar" aria-hidden="true">
                      <span />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Button (Below sticky area so phone stops before Passport) */}
        <div className="journey-footer-cta">
          <a
            href="#journey"
            className="btn-pill filled"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate("journey");
              }
            }}
          >
            How it works
          </a>
        </div>
      </div>
    </section>
  );
}
