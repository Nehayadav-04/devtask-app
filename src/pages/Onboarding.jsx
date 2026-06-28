import { useState } from "react";
import "./Onboarding.css";

const slides = [
  {
    id: 0,
    illustration: (
      <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="ob-svg">
        <rect x="30" y="40" width="180" height="130" rx="14" fill="rgba(79,70,229,0.12)" stroke="rgba(99,102,241,0.3)" strokeWidth="1.5"/>
        <rect x="46" y="64" width="80" height="8" rx="4" fill="rgba(99,102,241,0.6)"/>
        <rect x="46" y="80" width="110" height="6" rx="3" fill="rgba(255,255,255,0.12)"/>
        <rect x="46" y="94" width="90" height="6" rx="3" fill="rgba(255,255,255,0.08)"/>
        <rect x="46" y="116" width="148" height="36" rx="8" fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.25)" strokeWidth="1"/>
        <circle cx="62" cy="134" r="10" fill="rgba(99,102,241,0.3)"/>
        <path d="M58 134L61 137L67 131" stroke="rgba(165,155,255,1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="78" y="128" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.2)"/>
        <rect x="78" y="137" width="40" height="4" rx="2" fill="rgba(255,255,255,0.1)"/>
        <circle cx="186" cy="56" r="20" fill="rgba(124,58,237,0.2)" stroke="rgba(124,58,237,0.4)" strokeWidth="1.5"/>
        <path d="M178 56L182 60L194 52" stroke="rgba(167,139,250,1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    headline: "Organize your\ndev workflow",
    body: "Create tasks, set priorities, and track progress across every project — all in one place.",
  },
  {
    id: 1,
    illustration: (
      <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="ob-svg">
        <circle cx="120" cy="100" r="60" fill="rgba(16,185,129,0.08)" stroke="rgba(16,185,129,0.2)" strokeWidth="1.5"/>
        <path d="M80 100 Q80 60 120 60 Q160 60 160 100" stroke="rgba(16,185,129,0.5)" strokeWidth="2" fill="none" strokeDasharray="4 3"/>
        <circle cx="80" cy="100" r="8" fill="rgba(16,185,129,0.3)" stroke="rgba(16,185,129,0.6)" strokeWidth="1.5"/>
        <circle cx="120" cy="60" r="8" fill="rgba(79,70,229,0.3)" stroke="rgba(99,102,241,0.6)" strokeWidth="1.5"/>
        <circle cx="160" cy="100" r="8" fill="rgba(124,58,237,0.3)" stroke="rgba(124,58,237,0.6)" strokeWidth="1.5"/>
        <rect x="96" y="88" width="48" height="24" rx="6" fill="rgba(15,23,42,0.8)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <rect x="102" y="94" width="20" height="4" rx="2" fill="rgba(16,185,129,0.7)"/>
        <rect x="102" y="102" width="32" height="3" rx="1.5" fill="rgba(255,255,255,0.15)"/>
        <rect x="56" y="140" width="128" height="20" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
        <rect x="64" y="146" width="40" height="4" rx="2" fill="rgba(99,102,241,0.4)"/>
        <rect x="112" y="146" width="28" height="4" rx="2" fill="rgba(16,185,129,0.3)"/>
        <rect x="148" y="146" width="20" height="4" rx="2" fill="rgba(124,58,237,0.3)"/>
      </svg>
    ),
    headline: "Collaborate\nwithout friction",
    body: "Assign tasks to teammates, leave comments, and keep everyone aligned on what matters.",
  },
  {
    id: 2,
    illustration: (
      <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="ob-svg">
        <rect x="40" y="30" width="160" height="140" rx="12" fill="rgba(245,158,11,0.06)" stroke="rgba(245,158,11,0.15)" strokeWidth="1.5"/>
        <rect x="56" y="52" width="128" height="32" rx="8" fill="rgba(245,158,11,0.1)" stroke="rgba(245,158,11,0.2)" strokeWidth="1"/>
        <rect x="64" y="60" width="48" height="6" rx="3" fill="rgba(245,158,11,0.6)"/>
        <rect x="64" y="70" width="72" height="4" rx="2" fill="rgba(255,255,255,0.12)"/>
        <rect x="128" y="58" width="20" height="20" rx="4" fill="rgba(245,158,11,0.15)"/>
        <text x="138" y="72" textAnchor="middle" fill="rgba(245,158,11,0.8)" fontSize="11" fontWeight="700">!</text>
        <rect x="56" y="92" width="128" height="24" rx="6" fill="rgba(79,70,229,0.1)" stroke="rgba(99,102,241,0.2)" strokeWidth="1"/>
        <rect x="64" y="98" width="60" height="4" rx="2" fill="rgba(99,102,241,0.5)"/>
        <rect x="64" y="106" width="40" height="3" rx="1.5" fill="rgba(255,255,255,0.1)"/>
        <circle cx="168" cy="104" r="6" fill="rgba(16,185,129,0.2)" stroke="rgba(16,185,129,0.4)" strokeWidth="1"/>
        <path d="M165 104L167.5 106.5L171 101.5" stroke="rgba(16,185,129,0.9)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="56" y="124" width="128" height="24" rx="6" fill="rgba(244,63,94,0.1)" stroke="rgba(244,63,94,0.2)" strokeWidth="1"/>
        <rect x="64" y="130" width="50" height="4" rx="2" fill="rgba(244,63,94,0.5)"/>
        <rect x="64" y="138" width="35" height="3" rx="1.5" fill="rgba(255,255,255,0.1)"/>
        <circle cx="168" cy="136" r="6" fill="rgba(244,63,94,0.15)" stroke="rgba(244,63,94,0.3)" strokeWidth="1"/>
        <path d="M165 136H171M168 133V139" stroke="rgba(244,63,94,0.7)" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    headline: "Never miss a\ndeadline again",
    body: "Smart reminders and priority flags keep your most important tasks front and center.",
  },
];

export default function Onboarding({ onNext }) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = (idx) => {
    if (animating || idx === current) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 250);
  };

  const handleNext = () => {
    if (current < slides.length - 1) {
      goTo(current + 1);
    } else {
      onNext();
    }
  };

  const slide = slides[current];
  const isLast = current === slides.length - 1;

  return (
    <div className="page ob-page">
      <div className="ob-statusbar">
        <span>9:41</span>
        <div className="status-icons">
          <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
            <rect x="0" y="3" width="3" height="9" rx="1" opacity="0.3"/>
            <rect x="4.5" y="2" width="3" height="10" rx="1" opacity="0.5"/>
            <rect x="9" y="0" width="3" height="12" rx="1" opacity="0.8"/>
            <rect x="13.5" y="0" width="2.5" height="12" rx="1"/>
          </svg>
          <svg width="15" height="12" viewBox="0 0 15 12" fill="currentColor">
            <path d="M7.5 2.5C9.8 2.5 11.8 3.6 13.1 5.3L14.5 3.9C12.8 1.8 10.3 0.5 7.5 0.5C4.7 0.5 2.2 1.8 0.5 3.9L1.9 5.3C3.2 3.6 5.2 2.5 7.5 2.5Z" opacity="0.4"/>
            <path d="M7.5 5.5C9 5.5 10.3 6.2 11.2 7.3L12.6 5.9C11.3 4.5 9.5 3.5 7.5 3.5C5.5 3.5 3.7 4.5 2.4 5.9L3.8 7.3C4.7 6.2 6 5.5 7.5 5.5Z" opacity="0.7"/>
            <circle cx="7.5" cy="10" r="1.5"/>
          </svg>
          <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
            <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="currentColor" strokeOpacity="0.35"/>
            <rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor"/>
            <path d="M23 4.5V7.5C23.8 7.2 24.5 6.4 24.5 6C24.5 5.6 23.8 4.8 23 4.5Z" fill="currentColor" fillOpacity="0.4"/>
          </svg>
        </div>
      </div>

      <button className="ob-skip" onClick={onNext}>Skip</button>

      <div className={`ob-illustration ${animating ? "ob-fade-out" : "ob-fade-in"}`}>
        {slide.illustration}
      </div>

      <div className="ob-body">
        <div className={`ob-text ${animating ? "ob-fade-out" : "ob-fade-in"}`}>
          <h2 className="ob-headline">
            {slide.headline.split("\n").map((line, i) => (
              <span key={i}>{line}{i === 0 && <br />}</span>
            ))}
          </h2>
          <p className="ob-desc">{slide.body}</p>
        </div>

        <div className="ob-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`ob-dot ${i === current ? "ob-dot-active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <div className="ob-actions">
          <button className="btn-primary" onClick={handleNext}>
            {isLast ? "Get Started" : "Continue"}
          </button>
          {current > 0 && (
            <button className="btn-secondary" onClick={() => goTo(current - 1)}>
              Back
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
