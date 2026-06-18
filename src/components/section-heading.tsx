import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto text-center" : ""}>
      <span className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>{eyebrow}</span>
      <h2
        className={`section-title ${align === "center" ? "mx-auto max-w-3xl" : "max-w-3xl"} ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`section-copy ${align === "center" ? "mx-auto" : ""} ${
            dark ? "!text-white/60" : ""
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
