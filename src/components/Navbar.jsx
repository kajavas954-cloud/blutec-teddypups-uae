import React, { useState, useEffect, useRef } from "react";
import logoImg from "../assets/logo.webp";
import "../styles/navbar.css";

const navItems = [
  { id: "home", label: "Home" },
  { id: "puppies", label: "Puppies" },
  { id: "families", label: "Happy families" },
  { id: "journey", label: "How it works" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Visit & contact" },
];

export default function Navbar({ currentPage = "home", onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const lastScrollYRef = useRef(0);

  // Directly track active section by page:
  // - On Home page, all sections stay tracked as "home" without linking/hijacking
  // - On Puppies page, it tracks only "puppies"
  // - On other dedicated pages, it tracks only that page
  const activeSection = (() => {
    if (
      currentPage === "puppies" ||
      currentPage === "puppy-max" ||
      currentPage === "puppy-detail" ||
      currentPage === "gone-home"
    ) {
      return "puppies";
    }
    if (currentPage === "families") return "families";
    if (currentPage === "journey") return "journey";
    if (currentPage === "faq") return "faq";
    if (currentPage === "contact") return "contact";
    return "home";
  })();

  // Track scroll direction:
  // - Scrolling DOWN -> navbar scrolls up and disappears
  // - Scrolling UP or near top -> navbar reveals smoothly
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          // Scrolled depth for shadow and cloud edge
          setScrolled(currentScrollY > 20);

          // Scroll direction handling
          if (currentScrollY <= 20) {
            // Near top of page, always reveal navbar
            setNavHidden(false);
          } else if (currentScrollY > lastScrollYRef.current + 8 && currentScrollY > 60) {
            // Scrolling DOWN -> hide navbar
            setNavHidden(true);
            setMenuOpen(false);
          } else if (currentScrollY < lastScrollYRef.current - 8) {
            // Scrolling UP -> reveal navbar
            setNavHidden(false);
          }

          lastScrollYRef.current = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    setNavHidden(false);

    if (onNavigate) {
      if (id === "puppies") {
        onNavigate("puppies");
      } else if (id === "families") {
        onNavigate("families");
      } else if (id === "journey") {
        onNavigate("journey");
      } else if (id === "faq") {
        onNavigate("faq");
      } else if (id === "contact") {
        onNavigate("contact");
      } else {
        onNavigate("home");
      }
    }
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""} ${navHidden ? "navbar-hidden" : ""}`}>
      {/* Full-width container from left edge to right edge */}
      <div className="navbar-fluid">
        {/* Left: Brand Logo + Name */}
        <a href="#home" className="navbar-brand" onClick={(e) => handleNavClick(e, "home")}>
          <img src={logoImg} alt="TeddyPups U.A.E." className="brand-logo-img" />
          <span className="brand-name">TeddyPups</span>
        </a>

        {/* Mobile Hamburger Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span /><span /><span />
        </button>

        {/* Center: Dynamic Navigation Links with Moving Active Paw */}
        <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? "active" : ""}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  <span className="nav-label">{item.label}</span>
                  {/* Paw icon switches dynamically to the active section */}
                  <span className="nav-paw-dot" aria-hidden="true">🐾</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: 3D Forest Green "WhatsApp us" Button */}
        <div className="navbar-right-action">
          <a
            href="https://api.whatsapp.com/send/?phone=919898124987&text=Hi+Insta+Biz+Web%2C+I%27d+like+to+discuss+a+project.&type=phone_number&app_absent=0"
            target="_blank"
            rel="noreferrer"
            className="navbar-wa-btn"
          >
            WhatsApp us
          </a>
        </div>
      </div>

      {/* 
        Bottom Scalloped Cloud Border:
        Appears automatically when the user scrolls down, hanging along the bottom of the sticky navbar
      */}
      <div className="navbar-cloud-edge" aria-hidden="true">
        <svg viewBox="0 0 1440 24" preserveAspectRatio="none" className="navbar-cloud-svg">
          <path
            d="
              M 0 0
              L 0 8
              Q 20 24 40 8
              Q 60 24 80 8
              Q 100 24 120 8
              Q 140 24 160 8
              Q 180 24 200 8
              Q 220 24 240 8
              Q 260 24 280 8
              Q 300 24 320 8
              Q 340 24 360 8
              Q 380 24 400 8
              Q 420 24 440 8
              Q 460 24 480 8
              Q 500 24 520 8
              Q 540 24 560 8
              Q 580 24 600 8
              Q 620 24 640 8
              Q 640 24 660 8
              Q 680 24 700 8
              Q 720 24 740 8
              Q 760 24 780 8
              Q 800 24 820 8
              Q 840 24 860 8
              Q 880 24 900 8
              Q 920 24 940 8
              Q 960 24 980 8
              Q 1000 24 1020 8
              Q 1040 24 1060 8
              Q 1080 24 1100 8
              Q 1120 24 1140 8
              Q 1160 24 1180 8
              Q 1170 24 1200 8
              Q 1230 24 1260 8
              Q 1280 24 1300 8
              Q 1320 24 1340 8
              Q 1360 24 1380 8
              Q 1400 24 1420 8
              Q 1430 24 1440 8
              L 1440 0
              Z
            "
            fill="#FDF9F0"
          />
        </svg>
      </div>
    </nav>
  );
}
