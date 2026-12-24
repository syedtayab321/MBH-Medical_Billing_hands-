"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Activity } from "lucide-react";

const MIN_VISIBLE_MS = 620;
const FAILSAFE_MS = 9000;

export function NavigationLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const startedAt = useRef(0);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const clearHideTimer = () => {
      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
        hideTimer.current = null;
      }
    };

    const showLoader = () => {
      clearHideTimer();
      startedAt.current = Date.now();
      setVisible(true);
      hideTimer.current = setTimeout(() => setVisible(false), FAILSAFE_MS);
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a") as HTMLAnchorElement | null;
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download") || anchor.getAttribute("aria-disabled") === "true") return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname) return;

      showLoader();
    };

    const onPopState = () => showLoader();

    // Capture phase runs before Next.js Link handlers, so navigation clicks cannot bypass the loader.
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      clearHideTimer();
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const elapsed = Date.now() - startedAt.current;
    const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setVisible(false), remaining);
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [pathname]);

  return (
    <div className={`navigation-loader ${visible ? "navigation-loader-visible" : ""}`} aria-hidden={!visible} role="status" aria-label="Loading page">
      <div className="navigation-loader-content">
        <span className="navigation-loader-mark"><Activity size={27}/></span>
        <strong>MBH PRO</strong>
        <span className="navigation-loader-caption">Preparing your experience</span>
        <span className="navigation-loader-track"><i/></span>
      </div>
    </div>
  );
}
