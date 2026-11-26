import React from "react";
import useScrollReveal from "../hooks/useScrollReveal.js";
import "../styles/faq.css";

const faqItems = [
  {
    q: "Are your puppies vaccinated and health-checked?",
    a: "Yes. All our puppies come with a verified health certificate from licensed vets. Every puppy is vaccinated, dewormed, and thoroughly checked before joining your family."
  },
  {
    q: "Can I meet a puppy before I decide?",
    a: "Yes. Come meet our locally available puppies in our Downtown Dubai showroom and spend time bonding before making your decision."
  },
  {
    q: "Can I take my puppy home the same day?",
    a: "Local puppies are available immediately, so you can take your puppy home the same day."
  }
];

export default function FAQSection({ onNavigate }) {
  const ref = useScrollReveal();

  return (
    <section className="faq-section" id="faq">
      {/* Decorative stars and paw accents in background */}
      <div className="faq-ambient-accents" aria-hidden="true">
        <span className="faq-star star-1">✦</span>
        <span className="faq-star star-2">✦</span>
        <span className="faq-star star-3">✦</span>
        <span className="faq-star star-4">✦</span>
        <span className="faq-paw-bg paw-bg-1">🐾</span>
        <span className="faq-paw-bg paw-bg-2">🐾</span>
        <span className="faq-paw-bg paw-bg-3">🐾</span>
      </div>

      <div className="faq-container scroll-reveal" ref={ref}>
        {/* Left Column: Heading, Button, Mascot with Callout */}
        <div className="faq-left-col">
          <h2 className="faq-main-heading">
            Questions,<br />answered
          </h2>

          <div className="faq-btn-wrap">
            <a
              href="#faq"
              className="faq-read-all-btn"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate("faq");
                }
              }}
            >
              Read all questions
            </a>
          </div>

          {/* Target anchor for single moving mascot */}
          <div id="mascot-anchor-faq" className="faq-mascot-group anchor-only" aria-hidden="true" />
        </div>

        {/* Right Column: 3 Clean List Items with Diamond Sparkle */}
        <div className="faq-right-col">
          {faqItems.map((item, idx) => (
            <div key={idx} className="faq-list-item stagger">
              <div className="faq-item-header">
                <span className="faq-item-bullet" aria-hidden="true">✦</span>
                <h3 className="faq-item-question">{item.q}</h3>
              </div>
              <p className="faq-item-answer">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
