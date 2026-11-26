import React from 'react';
import HowItWorksSection from '../components/HowItWorksSection.jsx';
import Footer from "../components/Footer.jsx";
import '../styles/howItWorksPage.css';

export default function HowItWorksPage({ onNavigate }) {
  return (
    <main className="hiw-page">
      <HowItWorksSection onNavigate={onNavigate} />
      <Footer onNavigate={onNavigate} />
    </main>
  );
}
