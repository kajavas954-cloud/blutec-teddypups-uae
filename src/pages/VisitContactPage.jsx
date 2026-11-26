import React, { useState } from "react";
import Footer from "../components/Footer.jsx";
import "../styles/visitContactPage.css";

// Sitting puppy mascot with "huh?" bubble
function LetterMascot() {
  return (
    <div className="contact-mascot-container">
      <div className="contact-mascot-bubble">
        <span>huh?</span>
        <span className="contact-bubble-mark">?</span>
      </div>
      <svg viewBox="0 0 120 120" className="contact-mascot-svg" aria-hidden="true">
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
        {/* Eyes */}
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

export default function VisitContactPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    breed: "any puppy (not sure yet)",
    notes: ""
  });
  const [errors, setErrors] = useState(null);
  const [submitStage, setSubmitStage] = useState(null); // null | "sealing" | "envelope-drop" | "flag-flip" | "received"

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors && errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const hasName = formData.name.trim().length > 0;
    const hasPhone = formData.phone.trim().length > 0;

    if (!hasName || !hasPhone) {
      setErrors({
        name: !hasName,
        phone: !hasPhone
      });
      return;
    }

    setErrors(null);
    // Begin Sealing -> Envelope -> Mailbox -> Flag Transition
    setSubmitStage("sealing");

    setTimeout(() => {
      setSubmitStage("envelope-drop");
    }, 600);

    setTimeout(() => {
      setSubmitStage("flag-flip");
    }, 1400);

    setTimeout(() => {
      setSubmitStage("received");
    }, 2000);
  };

  return (
    <main className="contact-page">
      {/* ━━━ Header & Main Stage ━━━ */}
      <section className="contact-hero-section">
        {/* Cream scalloped top transition from sticky navbar */}
        <svg
          className="contact-wave-top"
          viewBox="0 0 1440 45"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 0,25 C 240,48 480,8 720,28 C 960,48 1200,10 1440,24 L 1440,0 L 0,0 Z"
            fill="#FBF3E4"
          />
        </svg>

        {/* ── Top Header Banner ── */}
        <div className="contact-header-container">
          <div className="contact-header-left">
            <h1 className="contact-main-heading">Get in touch<br />with us</h1>
          </div>
          <div className="contact-header-right">
            <p className="contact-header-desc">
              Have questions about our puppies or adoption process? Fill out the form, and our team will get back to you promptly. Whether ready to adopt or just seeking info, we'd love to hear from you!
            </p>
          </div>
        </div>

        {/* ── Two Column Content Grid ── */}
        <div className="contact-grid-container">
          {/* ━━━ Left Column: Direct Contact & Showroom Card ━━━ */}
          <div className="contact-left-col">
            {/* WhatsApp Big Action Button */}
            <a
              href="https://api.whatsapp.com/send/?phone=919898124987&text=Hi+Insta+Biz+Web%2C+I%27d+like+to+discuss+a+project.&type=phone_number&app_absent=0"
              target="_blank"
              rel="noreferrer"
              className="contact-whatsapp-btn"
            >
              <span>WhatsApp +91 50 000 0000</span>
            </a>

            {/* Direct Contact Lines */}
            <div className="contact-direct-lines">
              <div className="contact-line-item">
                <span className="contact-line-label">call us</span>
                <a href="tel:+919898124987" className="contact-line-val">
                  +91 50 000 0000
                </a>
              </div>
              <div className="contact-line-item">
                <span className="contact-line-label">email</span>
                <a href="mailto:info@instabizweb.com" className="contact-line-val">
                  info@instabizweb.com
                </a>
              </div>
            </div>

            {/* Visit us in Downtown Dubai Showroom Card */}
            <div className="contact-showroom-card">
              {/* Awning Striped Canopy matching reference */}
              <div className="showroom-awning" aria-hidden="true" />

              <div className="showroom-card-body">
                <div className="showroom-card-left">
                  <h3 className="showroom-title">Visit us in Downtown Dubai</h3>
                  <p className="showroom-desc">
                    Step into our Downtown Dubai showroom and experience the joy of choosing your puppy face-to-face.
                  </p>
                  <p className="showroom-location">
                    <span className="showroom-paw-icon" aria-hidden="true">🐾</span>
                    <span>Downtown Dubai, United Arab Emirates</span>
                  </p>
                  <a
                    href="https://www.instabizweb.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="showroom-maps-btn"
                  >
                    Open in Google Maps
                  </a>
                </div>

                <div className="showroom-card-right">
                  {/* Arched Showroom Puppy Photo matching reference */}
                  <div className="showroom-photo-arch">
                    <img
                      src="/assets/families/hf-02.jpg"
                      alt="Teddy puppy in Dubai showroom"
                      className="showroom-puppy-img"
                      onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=500&q=80'; }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ━━━ Right Column: "Dear TeddyPups," Ruled Letter Form & Transitions ━━━ */}
          <div className="contact-right-col">
            {submitStage === "received" ? (
              /* ── 2. Golden-Amber "Message received!" Card with Animated Paw Trail ── */
              <div className="contact-received-card">
                {/* Subtle Animated Paw Trail stepping across toward the card */}
                <div className="received-paw-trail" aria-hidden="true">
                  <span className="trail-paw p1">🐾</span>
                  <span className="trail-paw p2">🐾</span>
                  <span className="trail-paw p3">🐾</span>
                  <span className="trail-paw p4">🐾</span>
                </div>

                {/* Brown Mailbox Icon at Top */}
                <div className="received-mailbox-badge">
                  <svg viewBox="0 0 72 72" className="received-mailbox-svg" aria-hidden="true">
                    {/* Mailbox wooden post */}
                    <rect x="33" y="44" width="6" height="22" rx="2" fill="#5C3D2E" stroke="#2B160C" strokeWidth="2" />
                    {/* Mailbox dome */}
                    <path
                      d="M 16 44 L 56 44 C 59 44 61 41 61 38 L 61 22 C 61 11 51 5 36 5 C 21 5 11 11 11 22 L 11 38 C 11 41 13 44 16 44 Z"
                      fill="#7C4A2D"
                      stroke="#2B160C"
                      strokeWidth="2.5"
                    />
                    {/* Inner door */}
                    <path
                      d="M 18 41 L 54 41 C 56 41 58 38 58 35 L 58 22 C 58 13 50 8 36 8 C 22 8 14 13 14 22 L 14 35 C 14 38 16 41 18 41 Z"
                      fill="#633618"
                      stroke="#2B160C"
                      strokeWidth="1.8"
                    />
                    {/* Mail slot */}
                    <rect x="22" y="18" width="28" height="6" rx="3" fill="#2B160C" />
                    {/* Flipped Up Flag */}
                    <line x1="61" y1="28" x2="61" y2="12" stroke="#C44E38" strokeWidth="3" strokeLinecap="round" />
                    <rect x="61" y="12" width="11" height="8" rx="2" fill="#C44E38" stroke="#2B160C" strokeWidth="1.4" />
                    <circle cx="61" cy="28" r="3" fill="#2B160C" />
                  </svg>
                </div>

                <h2 className="received-title">Message received!</h2>
                <p className="received-desc">
                  Thank you — our team will get back to you promptly. For the quickest reply, message us on WhatsApp.
                </p>

                {/* Dark Green WhatsApp us Pill Button */}
                <a
                  href="https://api.whatsapp.com/send/?phone=919898124987&text=Hi+Insta+Biz+Web%2C+I%27d+like+to+discuss+a+project.&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noreferrer"
                  className="received-whatsapp-btn"
                >
                  <span>WhatsApp us</span>
                  <span className="received-wa-icon" aria-hidden="true">💬</span>
                </a>

                {/* Reset button to post another letter */}
                <button
                  type="button"
                  className="received-reset-btn"
                  onClick={() => {
                    setSubmitStage(null);
                    setFormData({
                      name: "",
                      phone: "",
                      email: "",
                      location: "",
                      breed: "any puppy (not sure yet)",
                      notes: ""
                    });
                  }}
                >
                  Post another note
                </button>
              </div>
            ) : submitStage === "envelope-drop" || submitStage === "flag-flip" ? (
              /* ── 1. Sealing -> Envelope -> Mailbox -> Flag Transition Stage ── */
              <div className="contact-transition-stage">
                <div className={`transition-envelope ${submitStage === "flag-flip" ? "dropped" : "dropping"}`}>
                  <svg viewBox="0 0 160 110" className="envelope-svg" aria-hidden="true">
                    {/* Envelope base */}
                    <rect x="5" y="25" width="150" height="80" rx="6" fill="#FFFDF8" stroke="#2B160C" strokeWidth="2.5" />
                    {/* Inner fold lines */}
                    <path d="M 5 25 L 80 75 L 155 25" fill="#FAF0DC" stroke="#2B160C" strokeWidth="2" />
                    <path d="M 5 105 L 60 60" stroke="#2B160C" strokeWidth="2" />
                    <path d="M 155 105 L 100 60" stroke="#2B160C" strokeWidth="2" />
                    {/* Envelope flap folded down */}
                    <path d="M 5 25 L 80 75 L 155 25 Z" fill="#FFF8EA" stroke="#2B160C" strokeWidth="2.5" />
                    {/* Brown/rust wax seal with paw print */}
                    <circle cx="80" cy="72" r="14" fill="#9C4318" stroke="#2B160C" strokeWidth="2" />
                    <circle cx="80" cy="72" r="11" fill="#B85328" />
                    <ellipse cx="80" cy="74" rx="4.5" ry="3.5" fill="#FFFDF8" />
                    <circle cx="75.5" cy="67.5" r="1.8" fill="#FFFDF8" />
                    <circle cx="79" cy="65.5" r="1.8" fill="#FFFDF8" />
                    <circle cx="82.5" cy="66" r="1.8" fill="#FFFDF8" />
                    <circle cx="85.5" cy="68.5" r="1.8" fill="#FFFDF8" />
                  </svg>
                </div>

                {/* Mailbox on wooden post */}
                <div className="transition-mailbox">
                  <svg viewBox="0 0 180 200" className="mailbox-svg" aria-hidden="true">
                    {/* Wooden post */}
                    <rect x="82" y="110" width="16" height="85" rx="3" fill="#5C3D2E" stroke="#2B160C" strokeWidth="2.5" />
                    <line x1="82" y1="135" x2="98" y2="135" stroke="#4A2E1B" strokeWidth="1.5" />
                    <line x1="82" y1="165" x2="98" y2="165" stroke="#4A2E1B" strokeWidth="1.5" />
                    {/* Mailbox body */}
                    <path
                      d="M 35 110 L 145 110 C 150 110 155 105 155 98 L 155 55 C 155 30 135 15 90 15 C 45 15 25 30 25 55 L 25 98 C 25 105 30 110 35 110 Z"
                      fill="#7C4A2D"
                      stroke="#2B160C"
                      strokeWidth="2.5"
                    />
                    {/* Front door */}
                    <path
                      d="M 40 102 L 140 102 C 144 102 147 98 147 92 L 147 55 C 147 34 130 22 90 22 C 50 22 33 34 33 55 L 33 92 C 33 98 36 102 40 102 Z"
                      fill="#633618"
                      stroke="#2B160C"
                      strokeWidth="2"
                    />
                    {/* Mail slot */}
                    <rect x="52" y="44" width="76" height="10" rx="5" fill="#2B160C" />
                    <path d="M 54 46 L 126 46" stroke="#8A4A22" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="90" cy="80" r="5" fill="#D4A76A" stroke="#2B160C" strokeWidth="1.5" />

                    {/* Side Flag flipping up */}
                    <g className={`transition-flag ${submitStage === "flag-flip" ? "is-flipped-up" : "is-down"}`}>
                      <line x1="155" y1="65" x2="155" y2="28" stroke="#C44E38" strokeWidth="4.5" strokeLinecap="round" />
                      <rect x="155" y="28" width="24" height="15" rx="2.5" fill="#C44E38" stroke="#2B160C" strokeWidth="1.8" />
                      <circle cx="155" cy="65" r="5" fill="#2B160C" />
                    </g>
                  </svg>
                </div>
              </div>
            ) : (
              /* ── Default Form: "Dear TeddyPups," Ruled Letter ── */
              <div className={`contact-letter-card ${submitStage === "sealing" ? "is-sealing" : ""}`}>
                <div className="letter-header">
                  <h2 className="letter-salutation">Dear TeddyPups,</h2>
                  {/* Stitched Leather Stamp matching Image 2 */}
                  <div className="letter-stitched-stamp" aria-hidden="true">
                    <span className="stamp-paw">🐾</span>
                  </div>
                </div>

                {/* Alert message if required fields are missing matching user reference */}
                {errors && (errors.name || errors.phone) && (
                  <div className="letter-error-alert" role="alert">
                    <p className="letter-error-title">Please check the highlighted fields.</p>
                    <ul className="letter-error-list">
                      {errors.name && <li>Please tell us your name.</li>}
                      {errors.phone && <li>Add a phone or WhatsApp number we can reach, with country code.</li>}
                    </ul>
                  </div>
                )}

                <form className="letter-form" onSubmit={handleSubmit} noValidate>
                  {/* Flowing Line 1: Name, Phone & Email matching reference */}
                  <div className="letter-prose-row">
                    <span className="letter-word">my name is</span>
                    <input
                      type="text"
                      name="name"
                      className={`letter-inline-input name-input ${errors?.name ? "has-error" : ""}`}
                      value={formData.name}
                      onChange={handleChange}
                      disabled={submitStage === "sealing"}
                    />
                    <span className="letter-word">, and you can reach me on</span>
                    <input
                      type="tel"
                      name="phone"
                      className={`letter-inline-input phone-input ${errors?.phone ? "has-error" : ""}`}
                      placeholder="+971 50 123 4567"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={submitStage === "sealing"}
                    />
                    <span className="letter-word">or by email at</span>
                  </div>

                  <div className="letter-prose-row">
                    <input
                      type="email"
                      name="email"
                      className="letter-inline-input email-input"
                      placeholder="optional"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={submitStage === "sealing"}
                    />
                    <span className="letter-word">.</span>
                  </div>

                  {/* Flowing Line 2: Location & Breed of interest */}
                  <div className="letter-prose-row">
                    <span className="letter-word">I live in</span>
                    <input
                      type="text"
                      name="location"
                      className="letter-inline-input loc-input"
                      placeholder="e.g. Dubai Marina"
                      value={formData.location}
                      onChange={handleChange}
                      disabled={submitStage === "sealing"}
                    />
                    <span className="letter-word">, and I'm curious about</span>
                    <div className="letter-select-wrap">
                      <select
                        name="breed"
                        className="letter-inline-select"
                        value={formData.breed}
                        onChange={handleChange}
                        disabled={submitStage === "sealing"}
                      >
                        <option value="any puppy (not sure yet)">any puppy (not sure yet)</option>
                        <option value="Korean Teacup Maltipoo">Korean Teacup Maltipoo</option>
                        <option value="Korean Teacup Pomeranian">Korean Teacup Pomeranian</option>
                        <option value="Toy / Teacup Poodle">Toy / Teacup Poodle</option>
                        <option value="Miniature Cavapoo">Miniature Cavapoo</option>
                        <option value="Miniature Shih Tzu">Miniature Shih Tzu</option>
                      </select>
                      <span className="select-arrow" aria-hidden="true">▾</span>
                    </div>
                    <span className="letter-word">.</span>
                  </div>

                  {/* Notes Area with Lined Ruled Paper effect */}
                  <div className="letter-notes-container">
                    <span className="letter-notes-prompt">Anything else you'd like to tell us...</span>
                    <textarea
                      name="notes"
                      className="letter-ruled-paper-textarea"
                      rows={4}
                      value={formData.notes}
                      onChange={handleChange}
                      disabled={submitStage === "sealing"}
                    />
                  </div>

                  {/* Submit Button Row matching reference */}
                  <div className="letter-action-row">
                    <p className="letter-signoff">with love, a future puppy parent</p>
                    <button
                      type="submit"
                      className={`letter-send-btn ${submitStage === "sealing" ? "is-loading" : ""}`}
                      disabled={submitStage === "sealing"}
                    >
                      {submitStage === "sealing" ? (
                        <>
                          <span className="sealing-spinner" aria-hidden="true" />
                          <span>Sealing the envelope...</span>
                        </>
                      ) : (
                        <span>Post my letter</span>
                      )}
                    </button>
                  </div>
                </form>

                {/* Puppy Mascot positioned near bottom right */}
                <LetterMascot />
              </div>
            )}
          </div>
        </div>

        {/* Seamless Dark Wave Divider into espresso footer */}
        <div className="contact-footer-wave-wrap" aria-hidden="true">
          <svg
            viewBox="0 0 1440 85"
            preserveAspectRatio="none"
            className="contact-footer-wave-svg"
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
