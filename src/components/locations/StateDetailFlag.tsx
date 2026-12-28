"use client";

type StateDetailFlagProps = {
  abbr: string;
  name: string;
};

export function StateDetailFlag({ abbr, name }: StateDetailFlagProps) {
  return (
    <img
      src={`https://flagcdn.com/us-${abbr.toLowerCase()}.svg`}
      alt={`${name} state flag`}
      width={72}
      height={48}
      onError={(event) => {
        const image = event.currentTarget;
        // Avoid repeatedly retrying the fallback if it is also unavailable.
        if (image.dataset.fallbackApplied === "true") return;
        image.dataset.fallbackApplied = "true";
        image.src = "/images/united-states-flag.svg";
        image.alt = `${name} state flag unavailable; United States flag shown`;
      }}
    />
  );
}
