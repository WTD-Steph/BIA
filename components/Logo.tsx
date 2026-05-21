interface LogoProps {
  height?: number;
  variant?: "navy" | "white";
  className?: string;
}

export function Logo({ height = 28, variant = "navy", className }: LogoProps) {
  const text = variant === "navy" ? "#1E3A8A" : "#FFFFFF";
  const arrow = variant === "navy" ? "#6B7280" : "rgba(255,255,255,0.7)";
  return (
    <svg
      role="img"
      aria-label="BIA — Berkat Import Asia"
      viewBox="0 0 160 60"
      height={height}
      className={className}
    >
      <text
        x="0"
        y="44"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="800"
        fontSize="44"
        letterSpacing="-1"
        fill={text}
      >
        BIA
      </text>
      <path
        d="M14 50 L138 50 L130 42 M138 50 L130 58"
        stroke={arrow}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
