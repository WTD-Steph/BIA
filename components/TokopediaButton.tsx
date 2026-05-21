interface Props {
  href: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  variant?: "solid" | "outline";
}

export function TokopediaButton({
  href,
  label = "Beli di Tokopedia",
  size = "md",
  variant = "solid",
}: Props) {
  const sizing =
    size === "lg"
      ? "px-6 py-3 text-base"
      : size === "sm"
      ? "px-3 py-1.5 text-xs"
      : "px-4 py-2 text-sm";

  const skin =
    variant === "outline"
      ? "border border-[#03AC0E] bg-white text-[#03AC0E] hover:bg-[#03AC0E]/5"
      : "bg-[#03AC0E] text-white hover:bg-[#029A0D]";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full font-semibold transition ${sizing} ${skin}`}
    >
      {label}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17L17 7M9 7h8v8" />
      </svg>
    </a>
  );
}
