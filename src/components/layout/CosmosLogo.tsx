export function CosmosLogo({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="15.5" stroke="#F5F7FA" strokeOpacity="0.22" strokeWidth="0.9" />
        <ellipse
          cx="18"
          cy="18"
          rx="14.5"
          ry="5.8"
          transform="rotate(-24 18 18)"
          stroke="#65D9FF"
          strokeWidth="1.35"
        />
        <ellipse
          cx="18"
          cy="18"
          rx="13"
          ry="4.2"
          transform="rotate(34 18 18)"
          stroke="#F5F7FA"
          strokeOpacity="0.6"
          strokeWidth="0.95"
        />
        <circle cx="18" cy="18" r="3.1" fill="#F5F7FA" />
        <circle cx="30.2" cy="12.6" r="1.45" fill="#FFB454" />
      </svg>
      <span className="font-display text-[15px] font-medium tracking-[0.26em] text-ink-primary">
        COSMOS
      </span>
    </span>
  );
}
