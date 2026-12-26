"use client";

import { useEffect, useState } from "react";
import { Activity } from "lucide-react";

/**
 * A short branded intro shown only on a full page load.
 * Client-side route changes are intentionally not blocked by a full-screen overlay.
 */
export function NavigationLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The app is already mounted at this point; do not wait for every image or
    // third-party resource to finish loading before revealing the page.
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, reducedMotion ? 100 : 420);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className={`navigation-loader ${visible ? "navigation-loader-visible" : ""}`}
      aria-hidden={!visible}
      role="status"
      aria-label="Loading MBH"
    >
      <div className="navigation-loader-content">
        <span className="navigation-loader-mark"><Activity size={29} /></span>
        <strong>MBH</strong>
        <span className="navigation-loader-caption">Connecting your revenue cycle experience</span>
        <span className="navigation-loader-track"><i /></span>
        <span className="navigation-loader-orbit" aria-hidden="true"><i /><i /><i /></span>
      </div>
    </div>
  );
}
