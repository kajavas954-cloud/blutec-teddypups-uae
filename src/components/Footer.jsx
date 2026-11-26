import React from "react";
import logoImg from "../assets/logo.webp";
import "../styles/footer.css";

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer" id="footer">
      {/* Night-sky ambient details: crescent moon + gold sparkles + subtle paw prints */}
      <div className="footer-sky-accents" aria-hidden="true">
        <div className="footer-moon-wrap">
          <svg viewBox="0 0 80 80" fill="none" className="footer-moon-svg">
            <path
              d="M52 14C37.6 14 26 25.6 26 40C26 54.4 37.6 66 52 66C55.4 66 58.6 65.3 61.5 64.1C51.2 61.5 43.5 51.7 43.5 40C43.5 28.3 51.2 18.5 61.5 15.9C58.6 14.7 55.4 14 52 14Z"
              fill="#FBF3E4"
            />
          </svg>
        </div>
        <span className="footer-sparkle fs-1">✦</span>
        <span className="footer-sparkle fs-2">✦</span>
        <span className="footer-sparkle fs-3">✦</span>
        <span className="footer-sparkle fs-4">✦</span>
        <span className="footer-sparkle fs-5">✦</span>
        <span className="footer-paw fp-1">🐾</span>
        <span className="footer-paw fp-2">🐾</span>
        <span className="footer-paw fp-3">🐾</span>
      </div>

      <div className="footer-inner">
        <div className="footer-grid">
          {/* Column 1 – Home, at last. */}
          <div className="footer-col col-brand">
            <h2 className="footer-display-heading">Home, at last.</h2>
            <p className="footer-brand-desc">
              TeddyPups U.A.E. is a Dubai-based brand specializing in miniature
              puppies, offering premium services and worldwide shipping.
            </p>

            {/* Crisp Puppy-in-Basket Illustration (~200px wide) */}
            <div className="puppy-basket-wrap" aria-hidden="true">
              <svg viewBox="0 0 220 155" fill="none" className="puppy-basket-svg">
                {/* Soft ground shadow */}
                <ellipse cx="110" cy="142" rx="82" ry="9" fill="rgba(0,0,0,0.35)" />

                {/* Basket back rim */}
                <ellipse cx="110" cy="88" rx="76" ry="20" fill="#7C4622" stroke="#2B160C" strokeWidth="2.4" />
                <ellipse cx="110" cy="88" rx="66" ry="14" fill="#4A2511" />

                {/* Cozy cream blanket inside basket */}
                <path
                  d="M46 88 Q75 72 110 78 Q145 72 174 88 Q155 102 110 102 Q65 102 46 88 Z"
                  fill="#FBF3E4"
                  stroke="#2B160C"
                  strokeWidth="2"
                />

                {/* Cozy Poodle Puppy tucked in basket */}
                <g className="basket-puppy-head">
                  {/* Left & right fluffy ears */}
                  <ellipse cx="83" cy="60" rx="10" ry="16" fill="#E3A557" stroke="#2B160C" strokeWidth="2.4" />
                  <ellipse cx="137" cy="60" rx="10" ry="16" fill="#E3A557" stroke="#2B160C" strokeWidth="2.4" />
                  {/* Top puff */}
                  <circle cx="110" cy="34" r="10.5" fill="#E3A557" stroke="#2B160C" strokeWidth="2.2" />
                  {/* Head */}
                  <circle cx="110" cy="58" r="23" fill="#F4C276" stroke="#2B160C" strokeWidth="2.5" />
                  {/* Happy closed/relaxed eyes or bright eyes */}
                  <circle cx="101" cy="54" r="3.6" fill="#2B160C" />
                  <circle cx="99.8" cy="52.8" r="1.2" fill="#FFFFFF" />
                  <circle cx="119" cy="54" r="3.6" fill="#2B160C" />
                  <circle cx="117.8" cy="52.8" r="1.2" fill="#FFFFFF" />
                  {/* Blush */}
                  <ellipse cx="94" cy="61" rx="3.8" ry="2.2" fill="#E9917A" opacity="0.55" />
                  <ellipse cx="126" cy="61" rx="3.8" ry="2.2" fill="#E9917A" opacity="0.55" />
                  {/* Snout */}
                  <ellipse cx="110" cy="65" rx="9.5" ry="7" fill="#FCEAD0" stroke="#2B160C" strokeWidth="2" />
                  <ellipse cx="110" cy="62" rx="3.2" ry="2.2" fill="#2B160C" />
                  <path d="M106.5 67 Q110 70 113.5 67" stroke="#2B160C" strokeWidth="1.8" strokeLinecap="round" />
                  {/* Little front paws resting on rim */}
                  <ellipse cx="88" cy="89" rx="9" ry="6.5" fill="#F4C276" stroke="#2B160C" strokeWidth="2.2" />
                  <ellipse cx="132" cy="89" rx="9" ry="6.5" fill="#F4C276" stroke="#2B160C" strokeWidth="2.2" />
                </g>

                {/* Woven Wicker Basket Body */}
                <path
                  d="M34 88 L48 134 Q110 148 172 134 L186 88 Q110 106 34 88 Z"
                  fill="#B86B35"
                  stroke="#2B160C"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                {/* Wicker weave horizontal lines */}
                <path d="M39 104 Q110 120 181 104" stroke="#7C421C" strokeWidth="2" fill="none" />
                <path d="M44 120 Q110 135 176 120" stroke="#7C421C" strokeWidth="2" fill="none" />
                {/* Wicker vertical ribs */}
                <path d="M64 95 L70 136" stroke="#7C421C" strokeWidth="1.8" opacity="0.65" />
                <path d="M92 98 L94 140" stroke="#7C421C" strokeWidth="1.8" opacity="0.65" />
                <path d="M128 98 L126 140" stroke="#7C421C" strokeWidth="1.8" opacity="0.65" />
                <path d="M156 95 L150 136" stroke="#7C421C" strokeWidth="1.8" opacity="0.65" />

                {/* Braided front rim */}
                <path
                  d="M31 86 Q110 105 189 86"
                  stroke="#D48B4E"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M31 86 Q110 105 189 86"
                  stroke="#2B160C"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Little collar tag / heart charm on basket */}
                <circle cx="110" cy="113" r="8" fill="#D4A04A" stroke="#2B160C" strokeWidth="1.8" />
                <path d="M110 116.5 L106.8 113.2 A2.2 2.2 0 0 1 110 110.5 A2.2 2.2 0 0 1 113.2 113.2 Z" fill="#9C4318" />
              </svg>
            </div>
          </div>

          {/* Column 2 – Explore */}
          <div className="footer-col col-explore">
            <h3 className="footer-sub-heading">Explore</h3>
            <ul className="footer-links">
              <li><a href="#puppies" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate("puppies"); } }}>Available puppies</a></li>
              <li><a href="#gone-home" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate("gone-home"); } }}>Gone home</a></li>
              <li><a href="#families" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate("families"); } }}>Happy families</a></li>
              <li><a href="#journey" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate("journey"); } }}>How it works</a></li>
              <li><a href="#journey" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate("journey"); } }}>Delivery &amp; collection</a></li>
              <li><a href="#faq" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate("faq"); } }}>FAQ</a></li>
              <li><a href="#contact" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate("contact"); } }}>Visit &amp; contact</a></li>
            </ul>
          </div>

          {/* Column 3 – Say hello */}
          <div className="footer-col col-contact" id="visit">
            <h3 className="footer-sub-heading">Say hello</h3>
            <div className="footer-contact-block">
              <p className="footer-whatsapp-line">
                <strong>WhatsApp</strong>{" "}
                <a
                  href="https://api.whatsapp.com/send/?phone=919898124987&text=Hi+Insta+Biz+Web%2C+I%27d+like+to+discuss+a+project.&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noreferrer"
                >
                  +91 98981 24987
                </a>
              </p>
              <p className="footer-contact-line">
                <a href="mailto:info@instabizweb.com">info@instabizweb.com</a>
              </p>
              <p className="footer-contact-line">
                Downtown Dubai, United Arab Emirates
              </p>
            </div>

            <div className="social-links">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-pill" aria-label="Instagram">
                Instagram
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="social-pill" aria-label="TikTok">
                TikTok
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-pill" aria-label="Facebook">
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <div className="footer-copyright-wrap">
            <img src={logoImg} alt="TeddyPups emblem" className="footer-emblem" />
            <span>© 2026 TeddyPups U.A.E.</span>
          </div>
          <p className="footer-tagline">every puppy is family</p>
        </div>
      </div>
    </footer>
  );
}
