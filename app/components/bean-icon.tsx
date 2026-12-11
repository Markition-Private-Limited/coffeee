export function BeanIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="6.5"
        transform="rotate(-40 12 12)"
        fill="currentColor"
      />
      <path
        d="M8 16.5C9.5 13 9.5 11 8 7.5"
        stroke="var(--bean-seam, #faf5ea)"
        strokeWidth="1.1"
        strokeLinecap="round"
        transform="rotate(-40 12 12)"
      />
    </svg>
  );
}
