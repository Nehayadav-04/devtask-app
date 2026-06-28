import { useEffect, useState } from "react";
import "./Splash.css";

export default function Splash({ onNext }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setLoaded(true), 100);
    const t2 = setTimeout(() => onNext(), 2600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onNext]);

  return (
    <div className="page splash-page">
      <div className="splash-bg">
        <div className="splash-blob blob-1" />
        <div className="splash-blob blob-2" />
        <div className="splash-grid" />
      </div>

      <div className={`splash-content ${loaded ? "splash-in" : ""}`}>
        <div className="splash-logo-wrap">
          <div className="splash-logo">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="12" fill="url(#logoGrad)" />
              <path d="M12 20.5L17 25.5L28 14.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="28" cy="14" r="3" fill="rgba(255,255,255,0.3)" />
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40">
                  <stop stopColor="#4F46E5"/>
                  <stop offset="1" stopColor="#7C3AED"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="splash-ring splash-ring-1" />
          <div className="splash-ring splash-ring-2" />
        </div>

        <h1 className="splash-title">DevTask</h1>
        <p className="splash-tagline">Ship faster. Stay focused.</p>

        <div className="splash-dots">
          <span className="dot dot-active" />
          <span className="dot" />
          <span className="dot" />
        </div>
      </div>

      <div className="splash-footer">
        <p className="splash-version">v2.1.0</p>
      </div>
    </div>
  );
}
