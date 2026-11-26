import React, { useState, useEffect, useRef } from 'react';
import '../styles/howItWorksPage.css';

// Bezier arc coordinates for Korea -> Dubai delivery flight matching image 1
// M 40 185 Q 260 40 500 170
const D_P0 = { x: 40, y: 185 };
const D_P1 = { x: 260, y: 40 };
const D_P2 = { x: 500, y: 170 };

function getDeliveryBezierPointAndAngle(t) {
  const u = 1 - t;
  const x = u * u * D_P0.x + 2 * u * t * D_P1.x + t * t * D_P2.x;
  const y = u * u * D_P0.y + 2 * u * t * D_P1.y + t * t * D_P2.y;

  // Tangent derivative for heading angle
  const dx = 2 * u * (D_P1.x - D_P0.x) + 2 * t * (D_P2.x - D_P1.x);
  const dy = 2 * u * (D_P1.y - D_P0.y) + 2 * t * (D_P2.y - D_P1.y);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

  return { x, y, angle };
}

/* ───────── Inline SVG Assets ───────── */

/** Sitting puppy mascot (matches the golden poodle brand mascot) */
function PuppyMascot({ className = '' }) {
  return (
    <svg viewBox="0 0 120 140" fill="none" className={`hiw-mascot-svg ${className}`}>
      {/* Body */}
      <ellipse cx="60" cy="115" rx="32" ry="22" fill="#E3A557" stroke="#2B160C" strokeWidth="2.2"/>
      {/* Tail */}
      <path d="M90 105 Q102 85 95 75" stroke="#D49040" strokeWidth="5" strokeLinecap="round" fill="none"/>
      <path d="M90 105 Q102 85 95 75" stroke="#2B160C" strokeWidth="2" strokeLinecap="round" fill="none"/>
      {/* Left ear */}
      <ellipse cx="38" cy="40" rx="12" ry="18" fill="#D49040" stroke="#2B160C" strokeWidth="2"/>
      {/* Right ear */}
      <ellipse cx="82" cy="40" rx="12" ry="18" fill="#D49040" stroke="#2B160C" strokeWidth="2"/>
      {/* Head */}
      <circle cx="60" cy="50" r="26" fill="#F4C276" stroke="#2B160C" strokeWidth="2.5"/>
      {/* Top puff */}
      <circle cx="60" cy="26" r="12" fill="#E3A557" stroke="#2B160C" strokeWidth="2"/>
      {/* Eyes */}
      <circle cx="50" cy="47" r="3.5" fill="#2B160C"/>
      <circle cx="49" cy="45.5" r="1.2" fill="#fff"/>
      <circle cx="70" cy="47" r="3.5" fill="#2B160C"/>
      <circle cx="69" cy="45.5" r="1.2" fill="#fff"/>
      {/* Blush */}
      <ellipse cx="43" cy="54" rx="4" ry="2.5" fill="#E9917A" opacity="0.5"/>
      <ellipse cx="77" cy="54" rx="4" ry="2.5" fill="#E9917A" opacity="0.5"/>
      {/* Snout */}
      <ellipse cx="60" cy="57" rx="9" ry="6.5" fill="#FCEAD0" stroke="#2B160C" strokeWidth="1.8"/>
      <ellipse cx="60" cy="54.5" rx="3" ry="2" fill="#2B160C"/>
      <path d="M56.5 59 Q60 62 63.5 59" stroke="#2B160C" strokeWidth="1.5" strokeLinecap="round"/>
      {/* Front paws */}
      <ellipse cx="42" cy="130" rx="10" ry="7" fill="#F4C276" stroke="#2B160C" strokeWidth="2"/>
      <ellipse cx="78" cy="130" rx="10" ry="7" fill="#F4C276" stroke="#2B160C" strokeWidth="2"/>
    </svg>
  );
}

/** Downtown Dubai skyline card illustration */
function DubaiSkylineCard() {
  return (
    <div className="hiw-dubai-card">
      <div className="hiw-dubai-card-inner">
        {/* Sun circle */}
        <div className="hiw-sun-circle" />
        {/* Skyline silhouette */}
        <svg viewBox="0 0 320 120" className="hiw-skyline-svg" preserveAspectRatio="xMidYMax meet">
          <rect x="20" y="50" width="18" height="70" rx="2" fill="#2B160C"/>
          <rect x="45" y="30" width="22" height="90" rx="2" fill="#2B160C"/>
          <rect x="74" y="55" width="16" height="65" rx="2" fill="#2B160C"/>
          <rect x="96" y="20" width="20" height="100" rx="2" fill="#2B160C"/>
          {/* Burj Khalifa inspired */}
          <polygon points="135,5 130,120 140,120" fill="#2B160C"/>
          <rect x="128" y="40" width="14" height="80" rx="1" fill="#2B160C"/>
          <rect x="155" y="45" width="18" height="75" rx="2" fill="#2B160C"/>
          <rect x="180" y="35" width="22" height="85" rx="2" fill="#2B160C"/>
          <rect x="210" y="50" width="16" height="70" rx="2" fill="#2B160C"/>
          <rect x="232" y="60" width="20" height="60" rx="2" fill="#2B160C"/>
          <rect x="258" y="40" width="18" height="80" rx="2" fill="#2B160C"/>
          <rect x="282" y="55" width="22" height="65" rx="2" fill="#2B160C"/>
        </svg>
        <span className="hiw-dubai-label">Downtown, Dubai</span>
      </div>
    </div>
  );
}

/** Flight path card illustration for Imported (Order upon request) */
function FlightPathCard() {
  return (
    <div className="hiw-flight-card">
      <div className="hiw-flight-card-inner">
        <svg viewBox="0 0 440 240" className="hiw-flight-arc-svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E9F2FA" />
              <stop offset="60%" stopColor="#F5F8FB" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>

          {/* Smooth rounded background filling the SVG card with soft sky tint */}
          <rect x="0" y="0" width="440" height="240" rx="16" fill="url(#skyGrad)" />

          {/* Large dashed arc from Europe · Korea to Dubai */}
          <path
            d="M 40 190 Q 220 50 400 180"
            stroke="#9C4B22"
            strokeWidth="3"
            strokeDasharray="6 7"
            strokeLinecap="round"
            fill="none"
          />

          {/* Minimalist Airplane Silhouette along the peak of the arc */}
          <g transform="translate(220, 68) rotate(14)">
            {/* Main fuselage & wings */}
            <path
              d="M -22 -2 
                 L -6 -2 
                 L -14 -16 
                 L -6 -16 
                 L 4 -2 
                 L 18 -2 
                 L 22 0 
                 L 18 2 
                 L 4 2 
                 L -6 16 
                 L -14 16 
                 L -6 2 
                 L -22 2 
                 L -26 8 
                 L -29 8 
                 L -27 0 
                 L -29 -8 
                 L -26 -8 
                 Z"
              fill="#FFFFFF"
              stroke="#2B160C"
              strokeWidth="2.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>

          {/* Origin text: Europe · Korea */}
          <text
            x="36"
            y="218"
            fontFamily="'Patrick Hand', cursive, sans-serif"
            fontSize="15"
            fill="#5A4030"
            letterSpacing="0.02em"
          >
            Europe · Korea
          </text>

          {/* Destination text: Dubai */}
          <text
            x="396"
            y="214"
            fontFamily="'Patrick Hand', cursive, sans-serif"
            fontSize="15"
            textAnchor="end"
            fill="#5A4030"
            letterSpacing="0.02em"
          >
            Dubai
          </text>
        </svg>
      </div>
    </div>
  );
}

/* ───────── Step card icon SVGs ───────── */
function IconExplore() {
  return (
    <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
      <circle cx="17" cy="17" r="12" stroke="#B86B35" strokeWidth="2.5" fill="none"/>
      <line x1="26" y1="26" x2="35" y2="35" stroke="#B86B35" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
}
function IconChoose() {
  return (
    <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
      <path d="M20 6 L23.5 16 L34 16 L25.5 22 L29 32 L20 26 L11 32 L14.5 22 L6 16 L16.5 16Z" fill="#F1C682" stroke="#B86B35" strokeWidth="2"/>
    </svg>
  );
}
function IconMeet() {
  return (
    <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
      <path d="M20 8 C10 8 4 16 4 22 C4 28 8 34 20 34 C32 34 36 28 36 22 C36 16 30 8 20 8Z" fill="#FBF3E4" stroke="#B86B35" strokeWidth="2"/>
      <circle cx="14" cy="20" r="2" fill="#2B160C"/>
      <circle cx="26" cy="20" r="2" fill="#2B160C"/>
      <path d="M15 26 Q20 30 25 26" stroke="#2B160C" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    </svg>
  );
}
function IconDelivery() {
  return (
    <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
      <rect x="4" y="12" width="22" height="16" rx="2" fill="#FBF3E4" stroke="#B86B35" strokeWidth="2"/>
      <polygon points="26,12 36,20 26,28" fill="#F1C682" stroke="#B86B35" strokeWidth="2"/>
      <circle cx="12" cy="30" r="3" fill="#B86B35"/>
      <circle cx="22" cy="30" r="3" fill="#B86B35"/>
    </svg>
  );
}

/* ───────── Stamp badge icons for promise section ───────── */
function StampHeart() {
  return (
    <svg viewBox="0 0 36 36" width="36" height="36" fill="none">
      <path d="M18 30 L6 20 C2 16 2 10 6 7 C10 4 14 5 18 10 C22 5 26 4 30 7 C34 10 34 16 30 20Z" fill="#E9917A" stroke="#2B160C" strokeWidth="1.5"/>
    </svg>
  );
}
function StampEye() {
  return (
    <svg viewBox="0 0 36 36" width="36" height="36" fill="none">
      <ellipse cx="18" cy="18" rx="14" ry="9" fill="none" stroke="#B86B35" strokeWidth="2"/>
      <circle cx="18" cy="18" r="5" fill="#B86B35"/>
      <circle cx="18" cy="18" r="2" fill="#FBF3E4"/>
    </svg>
  );
}
function StampShield() {
  return (
    <svg viewBox="0 0 36 36" width="36" height="36" fill="none">
      <path d="M18 4 L30 10 L30 20 C30 28 18 34 18 34 C18 34 6 28 6 20 L6 10Z" fill="#D4A04A" stroke="#2B160C" strokeWidth="1.5"/>
      <path d="M13 18 L16 22 L24 14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* ───────── Main Component ───────── */
export default function HowItWorksSection({ onNavigate }) {
  const [mode, setMode] = useState('dubai'); // 'dubai' or 'imported'
  const promiseRef = useRef(null);
  const [promiseRevealed, setPromiseRevealed] = useState(false);
  const deliverySectionRef = useRef(null);
  const [deliveryProgress, setDeliveryProgress] = useState(0.4);

  useEffect(() => {
    let rafId = null;

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        // Promise section scroll reveal for stamp effect
        if (promiseRef.current && !promiseRevealed) {
          const pRect = promiseRef.current.getBoundingClientRect();
          if (pRect.top <= window.innerHeight * 0.75) {
            setPromiseRevealed(true);
          }
        }

        // Delivery scroll
        const el = deliverySectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const start = vh * 0.9;
        const end = -rect.height * 0.2;
        const raw = (start - rect.top) / (start - end);
        const clamped = Math.max(0, Math.min(1, raw));
        setDeliveryProgress(clamped);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [promiseRevealed]);

  // Compute airplane position along the Korea (t=0.08) -> Dubai (t=0.92) curve
  const flightT = 0.08 + deliveryProgress * 0.84;
  const planePos = getDeliveryBezierPointAndAngle(flightT);

  return (
    <div className="hiw-page-wrap">

      {/* ━━━ Hero Banner ━━━ */}
      <section className="hiw-hero-banner">
        {/* Wavy top edge */}
        <svg className="hiw-hero-wave-top" viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path d="M0,40 C320,0 480,60 720,30 C960,0 1120,50 1440,20 L1440,60 L0,60Z" fill="var(--cream, #FBF3E4)"/>
        </svg>
        <div className="hiw-hero-inner">
          <div className="hiw-hero-left">
            <h1 className="hiw-hero-title">How it works</h1>
          </div>
          <div className="hiw-hero-right">
            <p className="hiw-hero-desc">
              Whether you choose to visit us locally or order a premium breed from overseas,
              TeddyPups is here to make the experience unforgettable.
            </p>
          </div>
        </div>
        {/* Section navigation pills */}
        <div className="hiw-nav-pills">
          <a href="#hiw-two-ways" className="hiw-nav-pill">1 Two ways home</a>
          <a href="#hiw-promise" className="hiw-nav-pill">2 Our premium puppy promise</a>
          <a href="#hiw-delivery" className="hiw-nav-pill">3 Delivery &amp; collection</a>
          <a href="#hiw-why" className="hiw-nav-pill">4 Why choose us</a>
        </div>
      </section>

      {/* ━━━ 1. Two Ways Home ━━━ */}
      <section className="hiw-section hiw-two-ways" id="hiw-two-ways">
        <div className="hiw-ways-header">
          <div className="hiw-ways-left">
            <p className="hiw-eyebrow">choose your way</p>
            <h2 className="hiw-heading">Two ways home</h2>
          </div>
          <div className="hiw-ways-right">
            <div className="hiw-toggle">
              <button
                className={mode === 'dubai' ? 'active' : ''}
                onClick={() => setMode('dubai')}
                aria-pressed={mode === 'dubai'}
              >
                <span className="hiw-toggle-main">In Dubai</span>
                <span className="hiw-toggle-sub">meet in person</span>
              </button>
              <button
                className={mode === 'imported' ? 'active' : ''}
                onClick={() => setMode('imported')}
                aria-pressed={mode === 'imported'}
              >
                <span className="hiw-toggle-main">Imported</span>
                <span className="hiw-toggle-sub">order upon request</span>
              </button>
            </div>
            <PuppyMascot className="hiw-toggle-mascot" />
          </div>
        </div>

        {/* Meet your puppy / Order upon request */}
        <div className="hiw-meet">
          <div className="hiw-meet-left">
            <h3 className="hiw-subtitle">
              {mode === 'dubai' ? 'Meet your puppy in person' : 'Order upon request'}
            </h3>
            <p className="hiw-copy">
              {mode === 'dubai'
                ? 'Visit our Dubai showroom, hold the little bundle of joy, and feel the connection before you decide.'
                : 'Looking for a truly exceptional companion? Our Order Upon Request service gives you access to some of the world\'s most sought-after teacup breeds — ethically sourced from the most reputable, certified breeders across Europe, Korea, and beyond.'}
            </p>
            {mode === 'imported' && (
              <p className="hiw-copy-italic">
                From Korean teacup poodles to rare Maltese, Pom, and Yorkie lines, we bring the world's finest puppies to Dubai, just for you.
              </p>
            )}
          </div>
          <div className="hiw-meet-right">
            {mode === 'dubai' ? <DubaiSkylineCard /> : <FlightPathCard />}
          </div>
        </div>

        {/* 4 Step Cards */}
        <div className="hiw-steps">
          {[
            { step: 1, title: 'Explore our puppies', desc: 'Browse our curated selection of healthy, happy puppies from trusted breeders worldwide.', Icon: IconExplore },
            { step: 2, title: 'Choose your puppy', desc: 'Found the one? Reserve your puppy and our team will guide you through the next steps.', Icon: IconChoose },
            { step: 3, title: 'Meet before you choose', desc: 'Visit our Dubai showroom or join a live video call to meet your puppy before committing.', Icon: IconMeet },
            { step: 4, title: 'Pick-up or delivery', desc: 'Collect your puppy in person or have them safely delivered to your door, anywhere in the world.', Icon: IconDelivery },
          ].map(({ step, title, desc, Icon }) => (
            <div className="hiw-step-card" key={step}>
              <div className="hiw-step-icon"><Icon /></div>
              <h4 className="hiw-step-num">Step {step}</h4>
              <p className="hiw-step-title">{title}</p>
              <p className="hiw-step-desc">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ━━━ Seamless Background Gradient Blend (Promise -> Delivery -> Why Choose Us -> CTA) ━━━ */}
      <div className="hiw-merged-blend">
        {/* ━━━ 2. Our Premium Puppy Promise (Passport Box) ━━━ */}
        <section
          ref={promiseRef}
          className="hiw-promise-band"
          id="hiw-promise"
        >
          <div className="hiw-passport-frame">
            {/* Faint paw prints on the passport paper */}
            <div className="hiw-passport-paws" aria-hidden="true">
              <span className="hiw-p-paw hpp-1">🐾</span>
              <span className="hiw-p-paw hpp-2">🐾</span>
              <span className="hiw-p-paw hpp-3">🐾</span>
            </div>

            {/* Header Area */}
            <div className="hiw-passport-header">
              <span className="hiw-passport-eyebrow">puppy passport</span>
              <h2 className="hiw-passport-title">
                Our premium<br />puppy promise
              </h2>
            </div>

            {/* 3 Interactive Stamped Badges */}
            <div className={`hiw-passport-stamps ${promiseRevealed ? 'is-stamped' : ''}`}>
              {/* Stamp 1: Circle (Hand-selected breeders) */}
              <div className="hiw-stamp-column sc-1">
                <div className="hiw-stamp-shape stamp-circle">
                  <div className="stamp-circle-inner">
                    <svg viewBox="0 0 32 32" className="stamp-icon" fill="none" stroke="#B85328" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M 16 26 C 16 26 5 18 5 11 C 5 7 8 4 12 4 C 14.5 4 15.5 5.5 16 6.5 C 16.5 5.5 17.5 4 20 4 C 24 4 27 7 27 11 C 27 18 16 26 16 26 Z" />
                      <path d="M 10 12 L 13 12 L 15 9 L 17 15 L 19 12 L 22 12" />
                    </svg>
                    <span className="stamp-label">Hand-selected<br />breeders</span>
                  </div>
                </div>
                <p className="hiw-stamp-desc">
                  We work only with breeders who uphold the highest ethical and health standards.
                </p>
              </div>

              {/* Stamp 2: Rectangle with rounded corners (Full transparency) */}
              <div className="hiw-stamp-column sc-2">
                <div className="hiw-stamp-shape stamp-rectangle">
                  <div className="stamp-rect-inner">
                    <svg viewBox="0 0 32 32" className="stamp-icon" fill="none" stroke="#2B7A58" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M 4 24 Q 14 22 20 16" strokeDasharray="2.5 2.5" />
                      <path d="M 22 6 L 26 10 L 23 13 L 29 16 L 27 18 L 20 17 L 18 23 L 15 22 L 17 16 L 12 15 L 10 18 L 8 17 L 9 12 L 8 7 L 10 6 L 12 9 L 17 8 L 16 2 L 19 1 Z" transform="translate(1, 0) scale(0.72)" />
                    </svg>
                    <span className="stamp-label-green">Full<br />transparency</span>
                  </div>
                </div>
                <p className="hiw-stamp-desc">
                  Photos, videos, and health certificates are shared before your puppy travels.
                </p>
              </div>

              {/* Stamp 3: Ellipse (Safe, stress-free delivery) */}
              <div className="hiw-stamp-column sc-3">
                <div className="hiw-stamp-shape stamp-oval">
                  <div className="stamp-oval-inner">
                    <svg viewBox="0 0 32 32" className="stamp-icon" fill="none" stroke="#5C3D2E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M 5 6 L 27 6 C 28.5 6 30 7.5 30 9 L 30 21 C 30 22.5 28.5 24 27 24 L 11 24 L 5 28 Z" />
                      <circle cx="12" cy="15" r="1.2" fill="#5C3D2E" stroke="none" />
                      <circle cx="17.5" cy="15" r="1.2" fill="#5C3D2E" stroke="none" />
                      <circle cx="23" cy="15" r="1.2" fill="#5C3D2E" stroke="none" />
                    </svg>
                    <span className="stamp-label-brown">Safe, stress-<br />free delivery</span>
                  </div>
                </div>
                <p className="hiw-stamp-desc">
                  We handle every detail of the import process, so your puppy arrives happy, healthy, and ready to love you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ━━━ 3. Delivery & Collection ━━━ */}
        <section
          ref={deliverySectionRef}
          className="hiw-section hiw-delivery-section"
          id="hiw-delivery"
        >
          <div className="hiw-delivery-header-wrap">
            <h2 className="hiw-heading">Delivery &amp; collection</h2>
          </div>
          <p className="hiw-delivery-sub-desc">
            From a same-day visit in Downtown Dubai to a flight from Korea, every
            puppy travels comfortably and arrives safely.
          </p>

          <div className="hiw-delivery">
            <div className="hiw-delivery-left">
              <div className="hiw-delivery-text-grid">
                <div className="hiw-delivery-text-item">
                  <h4 className="hiw-delivery-item-title">Take your puppy home the same day</h4>
                  <p className="hiw-delivery-item-desc">
                    Local puppies are available immediately — visit, fall in love, and go home together.
                  </p>
                </div>
                <div className="hiw-delivery-text-item">
                  <h4 className="hiw-delivery-item-title">Delivery within Dubai</h4>
                  <p className="hiw-delivery-item-desc">
                    Prefer to stay home? We deliver your puppy to your door within Dubai, safely and comfortably.
                  </p>
                </div>
                <div className="hiw-delivery-text-item">
                  <h4 className="hiw-delivery-item-title">Safe international cargo</h4>
                  <p className="hiw-delivery-item-desc">
                    We handle all the paperwork and ensure comfortable travel so your puppy arrives happy and stress-free.
                  </p>
                </div>
                <div className="hiw-delivery-text-item">
                  <h4 className="hiw-delivery-item-title">Worldwide delivery</h4>
                  <p className="hiw-delivery-item-desc">
                    We safely deliver puppies to loving homes all around the world. Our trusted international cargo partners ensure your new furry friend travels comfortably and arrives safely, no matter the distance.
                  </p>
                </div>
              </div>
            </div>

            <div className="hiw-delivery-right">
              {/* Dynamic scroll-driven Korea → Dubai flight trajectory with Skyline backdrop */}
              <div className="hiw-delivery-flight-box">
                <svg viewBox="0 0 540 320" className="hiw-delivery-scroll-svg">
                  {/* Subtle Skyline Backdrop matching Image 1 */}
                  <g className="hiw-delivery-skyline-bg" stroke="#C49B71" strokeWidth="2" fill="none" opacity="0.6">
                    {/* Horizontal ground baseline */}
                    <line x1="10" y1="230" x2="530" y2="230" />
                    {/* Korea left building */}
                    <rect x="25" y="165" width="22" height="65" />
                    {/* Buildings cluster */}
                    <rect x="52" y="140" width="28" height="90" />
                    <rect x="90" y="175" width="20" height="55" />
                    {/* Middle skyline (Burj Khalifa silhouette) */}
                    <polygon points="180,185 190,145 200,185" />
                    <rect x="187" y="145" width="6" height="85" />
                    <polygon points="230,195 240,110 250,195" />
                    <rect x="237" y="110" width="6" height="120" />
                    <rect x="270" y="150" width="24" height="80" />
                    <polygon points="270,150 282,135 294,150" />
                    {/* Right skyline (Dubai towers) */}
                    <rect x="330" y="170" width="26" height="60" />
                    <rect x="365" y="130" width="22" height="100" />
                    <rect x="398" y="160" width="30" height="70" />
                  </g>

                  {/* Dashed parabolic trajectory matching image 1 */}
                  <path
                    d="M 40 185 Q 260 40 500 170"
                    stroke="#8B4513"
                    strokeWidth="2.8"
                    strokeDasharray="6 8"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Korea Origin Point */}
                  <g className="hiw-flight-node-korea">
                    <circle cx="40" cy="185" r="5" fill="#8B4513" />
                    <text
                      x="40"
                      y="215"
                      fontFamily="'Patrick Hand', cursive, sans-serif"
                      fontSize="17"
                      fontWeight="600"
                      textAnchor="middle"
                      fill="#3A1F12"
                    >
                      Korea
                    </text>
                  </g>

                  {/* Dubai Destination Point */}
                  <g className="hiw-flight-node-dubai">
                    <circle cx="500" cy="170" r="5" fill="#8B4513" />
                    <text
                      x="500"
                      y="200"
                      fontFamily="'Patrick Hand', cursive, sans-serif"
                      fontSize="17"
                      fontWeight="600"
                      textAnchor="middle"
                      fill="#3A1F12"
                    >
                      Dubai
                    </text>
                  </g>

                  {/* EXACT AIRPLANE from Image 1: White pill fuselage, warm terracotta wings & tail */}
                  <g
                    transform={`translate(${planePos.x}, ${planePos.y}) rotate(${planePos.angle})`}
                    style={{ transition: 'transform 0.08s ease-out' }}
                  >
                    {/* Top Main Wing */}
                    <polygon
                      points="10,-12 35,-55 -8,-55 -2,-12"
                      fill="#B85328"
                      stroke="#2B160C"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />

                    {/* Tail Fin */}
                    <polygon
                      points="-65,-8 -95,-38 -78,-38 -55,-8"
                      fill="#B85328"
                      stroke="#2B160C"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />

                    {/* Bottom Main Wing */}
                    <polygon
                      points="12,12 38,55 -5,55 0,12"
                      fill="#B85328"
                      stroke="#2B160C"
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />

                    {/* Smooth Pill Fuselage */}
                    <rect
                      x="-75"
                      y="-18"
                      width="150"
                      height="36"
                      rx="18"
                      fill="#FFFDF9"
                      stroke="#2B160C"
                      strokeWidth="3.6"
                    />

                    {/* Front Cockpit Glint Arc */}
                    <path
                      d="M 55 -10 A 14 14 0 0 1 68 6"
                      stroke="#2B160C"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* ━━━ 4. Why Choose Us ━━━ */}
        <section className="hiw-section hiw-why-section" id="hiw-why">
          <div className="hiw-why">
            <div className="hiw-why-left">
              <h2 className="hiw-heading">Why<br />choose us</h2>
              <div className="hiw-why-left-text">
                <p>
                  We're here to help you find a new family member. From the moment you visit our site to the joyful day your puppy arrives at your door, we're with you every step of the way.
                </p>
                <p>
                  Our mission is to make the entire adoption process smooth, transparent, and full of love.
                </p>
              </div>
            </div>

            <div className="hiw-why-right">
              {/* Item 1: International cargo */}
              <div className="hiw-why-item">
                <div className="hiw-why-icon-wrap" aria-hidden="true">
                  <svg viewBox="0 0 44 44" className="hiw-why-svg-icon" fill="none" stroke="#B85328" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    {/* Airplane flight path dashed arc */}
                    <path d="M 4 36 Q 16 34 26 26" strokeDasharray="3 3" />
                    {/* Outline airplane icon */}
                    <path d="M 28 8 L 34 14 L 30 18 L 40 22 L 38 25 L 28 23 L 24 33 L 20 31 L 22 22 L 15 20 L 12 24 L 9 23 L 11 16 L 9 9 L 12 8 L 15 12 L 22 10 L 20 1 L 24 -1 Z" transform="translate(6, 4) scale(0.68)" />
                  </svg>
                </div>
                <div className="hiw-why-text">
                  <h4 className="hiw-why-title">International cargo</h4>
                  <p className="hiw-why-desc">
                    We safely deliver puppies to loving homes all around the world. Our trusted international cargo partners ensure your new furry friend travels comfortably and arrives safely, no matter the distance.
                  </p>
                </div>
              </div>

              {/* Item 2: Support 24/7 */}
              <div className="hiw-why-item">
                <div className="hiw-why-icon-wrap" aria-hidden="true">
                  <svg viewBox="0 0 44 44" className="hiw-why-svg-icon" fill="none" stroke="#B85328" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    {/* Outline speech bubble with 3 dots */}
                    <path d="M 6 8 L 38 8 C 40.2 8 42 9.8 42 12 L 42 28 C 42 30.2 40.2 32 38 32 L 14 32 L 6 38 Z" />
                    <circle cx="16" cy="20" r="1.5" fill="#B85328" stroke="none" />
                    <circle cx="24" cy="20" r="1.5" fill="#B85328" stroke="none" />
                    <circle cx="32" cy="20" r="1.5" fill="#B85328" stroke="none" />
                  </svg>
                </div>
                <div className="hiw-why-text">
                  <h4 className="hiw-why-title">Support 24/7</h4>
                  <p className="hiw-why-desc">
                    Our team is available 24/7 to answer your questions and assist you through every step of the adoption process. From choosing your puppy to post-delivery support — we're just a message away.
                  </p>
                </div>
              </div>

              {/* Item 3: Health guarantee */}
              <div className="hiw-why-item">
                <div className="hiw-why-icon-wrap" aria-hidden="true">
                  <svg viewBox="0 0 44 44" className="hiw-why-svg-icon" fill="none" stroke="#B85328" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    {/* Outline heart with pulse / heartbeat line */}
                    <path d="M 22 39 C 22 39 6 28 6 16 C 6 10 10.5 6 16 6 C 19.5 6 21 8.5 22 10 C 23 8.5 24.5 6 28 6 C 33.5 6 38 10 38 16 C 38 28 22 39 22 39 Z" />
                    <path d="M 12 18 L 18 18 L 20 14 L 24 22 L 26 18 L 32 18" />
                  </svg>
                </div>
                <div className="hiw-why-text">
                  <h4 className="hiw-why-title">Health guarantee</h4>
                  <p className="hiw-why-desc">
                    All our puppies come with a verified health certificate from licensed vets. We ensure every puppy is vaccinated, dewormed, and thoroughly checked before joining your family.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ━━━ CTA Card ━━━ */}
        <section className="hiw-section">
          <div className="hiw-cta-card">
            <div className="hiw-cta-content">
              <h2 className="hiw-cta-title">Unique and high quality puppies</h2>
              <p className="hiw-cta-desc">
                Ready to find your new best friend? Chat with us or browse our available puppies today.
              </p>
              <div className="hiw-cta-buttons">
                <a
                  href="https://api.whatsapp.com/send/?phone=919898124987&text=Hi+Insta+Biz+Web%2C+I%27d+like+to+discuss+a+project.&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noreferrer"
                  className="hiw-btn-whatsapp"
                  style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
                >
                  Ask us on WhatsApp
                </a>
                <button
                  type="button"
                  className="hiw-btn-puppies"
                  onClick={() => {
                    if (onNavigate) {
                      onNavigate("puppies");
                    }
                  }}
                >
                  See available puppies
                </button>
              </div>
            </div>
            <div className="hiw-cta-illustration">
              <PuppyMascot className="hiw-cta-mascot" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
