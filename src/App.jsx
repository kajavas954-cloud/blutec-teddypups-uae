import React, { useState, useEffect, useCallback, useRef } from "react";
import Navbar from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import MeetPupsSection from "./components/MeetPupsSection.jsx";
import WaysToMeetSection from "./components/WaysToMeetSection.jsx";
import PuppyJourneySection from "./components/PuppyJourneySection.jsx";
import PuppyPassportSection from "./components/PuppyPassportSection.jsx";
import HappyFamiliesSection from "./components/HappyFamiliesSection.jsx";
import FAQSection from "./components/FAQSection.jsx";
import CTASection from "./components/CTASection.jsx";
import Footer from "./components/Footer.jsx";
import PuppiesPage from "./components/PuppiesPage.jsx";
import PuppyDetailPage from "./components/PuppyDetailPage.jsx";
import GoneHomePage from "./components/GoneHomePage.jsx";
import HappyFamiliesPage from "./components/HappyFamiliesPage.jsx";
import HowItWorksPage from "./pages/HowItWorksPage.jsx";
import FAQPage from "./pages/FAQPage.jsx";
import VisitContactPage from "./pages/VisitContactPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import PawCursorTrail from "./components/PawCursorTrail.jsx";
import PageTransitionOverlay from "./components/PageTransitionOverlay.jsx";

function getInitialPage() {
  if (typeof window !== "undefined") {
    const path = window.location.pathname;
    if (path === "/puppies/max" || path === "/puppy/max" || (path.startsWith("/puppies/") && path !== "/puppies")) return "puppy-detail";
    if (path === "/puppies") return "puppies";
    if (path === "/gone-home") return "gone-home";
    if (path === "/happy-families" || path === "/families") return "families";
    if (path === "/how-it-works" || path === "/journey") return "journey";
    if (path === "/faq") return "faq";
    if (path === "/contact" || path === "/visit-contact") return "contact";
  }
  return "home";
}

function getInitialPuppyWhere() {
  if (typeof window !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const whereParam = params.get("where");
    if (whereParam) return whereParam;
  }
  return "Everywhere";
}

function App() {
  const [currentPage, setCurrentPage] = useState(getInitialPage);
  const [puppyFilterWhere, setPuppyFilterWhere] = useState(getInitialPuppyWhere);
  const [selectedPuppyId, setSelectedPuppyId] = useState(() => {
    if (typeof window !== "undefined") {
      const match = window.location.pathname.match(/\/puppies\/([^/]+)/);
      if (match && match[1]) {
        return match[1] === "max" ? "max-maltipoo" : decodeURIComponent(match[1]);
      }
    }
    return "max-maltipoo";
  });
  const [isTransitioning, setIsTransitioning] = useState(true);
  const transitionTimeoutRef = useRef(null);

  const triggerPageTransition = useCallback(() => {
    if (transitionTimeoutRef.current) {
      clearTimeout(transitionTimeoutRef.current);
    }
    setIsTransitioning(true);
    window.scrollTo(0, 0);
    transitionTimeoutRef.current = setTimeout(() => {
      setIsTransitioning(false);
    }, 750);
  }, []);

  useEffect(() => {
    // Initial opening transition
    transitionTimeoutRef.current = setTimeout(() => {
      setIsTransitioning(false);
    }, 750);
    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const page = getInitialPage();
      triggerPageTransition();
      setCurrentPage(page);
      setPuppyFilterWhere(getInitialPuppyWhere());
      if (page === "puppy-max" || page === "puppy-detail") {
        const match = window.location.pathname.match(/\/puppies\/([^/]+)/);
        if (match && match[1]) {
          setSelectedPuppyId(match[1] === "max" ? "max-maltipoo" : decodeURIComponent(match[1]));
        }
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [triggerPageTransition]);

  const navigateTo = useCallback((page, sectionOrOptions = null) => {
    const isAnchorScrollOnSamePage =
      page === "home" &&
      currentPage === "home" &&
      typeof sectionOrOptions === "string" &&
      sectionOrOptions !== "home";

    if (!isAnchorScrollOnSamePage) {
      triggerPageTransition();
    }

    setCurrentPage(page);

    if (page === "puppies") {
      let targetWhere = "Everywhere";
      if (typeof sectionOrOptions === "object" && sectionOrOptions !== null) {
        if (sectionOrOptions.where) {
          targetWhere = sectionOrOptions.where;
        }
      } else if (
        typeof sectionOrOptions === "string" &&
        sectionOrOptions &&
        sectionOrOptions !== "home" &&
        sectionOrOptions !== "puppies"
      ) {
        targetWhere = sectionOrOptions;
      }
      setPuppyFilterWhere(targetWhere);

      const targetPath =
        targetWhere !== "Everywhere"
          ? `/puppies?where=${encodeURIComponent(targetWhere)}`
          : "/puppies";

      if (window.location.pathname + window.location.search !== targetPath) {
        window.history.pushState({}, "", targetPath);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (page === "puppy-max" || page === "puppy-detail") {
      let pupId = "max-maltipoo";
      if (typeof sectionOrOptions === "string" && sectionOrOptions) {
        pupId = sectionOrOptions;
      } else if (typeof sectionOrOptions === "object" && sectionOrOptions?.id) {
        pupId = sectionOrOptions.id;
      }
      setSelectedPuppyId(pupId);
      const targetPath = pupId === "max-maltipoo" ? "/puppies/max" : `/puppies/${encodeURIComponent(pupId)}`;
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, "", targetPath);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (page === "families") {
      if (window.location.pathname !== "/happy-families") {
        window.history.pushState({}, "", "/happy-families");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (page === "gone-home") {
      if (window.location.pathname !== "/gone-home") {
        window.history.pushState({}, "", "/gone-home");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (page === "journey") {
      if (window.location.pathname !== "/how-it-works") {
        window.history.pushState({}, "", "/how-it-works");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (page === "faq") {
      if (window.location.pathname !== "/faq") {
        window.history.pushState({}, "", "/faq");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (page === "contact") {
      if (window.location.pathname !== "/contact") {
        window.history.pushState({}, "", "/contact");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (window.location.pathname !== "/") {
      window.history.pushState({}, "", "/");
    }

    const sectionId = typeof sectionOrOptions === "string" ? sectionOrOptions : null;

    if (!sectionId || sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        const headerOffset = 70;
        const elementPosition =
          el.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
          top: elementPosition - headerOffset,
          behavior: "smooth",
        });
      }
    }, 50);
  }, []);

  return (
    <div className="app">
      <PageTransitionOverlay isTransitioning={isTransitioning} />
      <PawCursorTrail />
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {currentPage === "puppies" ? (
        <PuppiesPage onNavigate={navigateTo} initialWhere={puppyFilterWhere} />
      ) : currentPage === "puppy-max" || currentPage === "puppy-detail" ? (
        <PuppyDetailPage onNavigate={navigateTo} puppyId={selectedPuppyId} />
      ) : currentPage === "gone-home" ? (
        <GoneHomePage onNavigate={navigateTo} />
      ) : currentPage === "families" ? (
        <HappyFamiliesPage onNavigate={navigateTo} />
      ) : currentPage === "journey" ? (
        <HowItWorksPage onNavigate={navigateTo} />
      ) : currentPage === "faq" ? (
        <FAQPage onNavigate={navigateTo} />
      ) : currentPage === "contact" ? (
        <VisitContactPage onNavigate={navigateTo} />
      ) : (
        <HomePage onNavigate={navigateTo} />
      )}
    </div>
  );
}

export default App;
