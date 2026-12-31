"use client";

import { useState } from "react";

const software = [
  { name: "AdvancedMD", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e4/AdvancedMD_logo.png", monogram: "A" },
  { name: "athenahealth", logo: "https://icon.horse/icon/athenahealth.com", monogram: "a" },
  { name: "Veradigm", logo: "https://icon.horse/icon/veradigm.com", monogram: "V" },
  { name: "eClinicalWorks", logo: "https://icon.horse/icon/eclinicalworks.com", monogram: "e" },
  { name: "Epic", logo: "https://icon.horse/icon/epic.com", monogram: "E" },
  { name: "Oracle Health", logo: "https://icon.horse/icon/oracle.com", monogram: "O" },
  { name: "NextGen Healthcare", logo: "https://icon.horse/icon/nextgen.com", monogram: "N" },
  { name: "Tebra", logo: "https://icon.horse/icon/tebra.com", monogram: "T" },
  { name: "DrChrono", logo: "https://icon.horse/icon/drchrono.com", monogram: "D" },
  { name: "Practice Fusion", logo: "https://icon.horse/icon/practicefusion.com", monogram: "P" },
];

function SoftwareLogoCard({ item, copy }: { item: (typeof software)[number]; copy: number }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="software-logo-card" title={item.name}>
      <div className="software-logo-image-wrap">
        {!failed ? (
          <img
            src={item.logo}
            alt={copy === 0 ? `${item.name} logo` : ""}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="software-logo-fallback" aria-label={`${item.name} logo unavailable`}>
            {item.monogram}
          </span>
        )}
      </div>
      <span className="software-logo-name">{item.name}</span>
    </div>
  );
}

function LogoLane({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={`software-logo-lane${reverse ? " software-logo-lane-reverse" : ""}`}>
      <div className="software-logo-track">
        {[0, 1].map((copy) => (
          <div className="software-logo-group" key={copy} aria-hidden={copy === 1}>
            {software.map((item) => (
              <SoftwareLogoCard item={item} copy={copy} key={`${copy}-${item.name}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SoftwareLogoMarquee() {
  return (
    <div className="software-logo-marquee" aria-label="Healthcare software platforms">
      <LogoLane />
      <LogoLane reverse />
    </div>
  );
}
