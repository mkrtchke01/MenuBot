import { Bot } from "lucide-react";

interface LogoProps {
  light?: boolean;
}

export function Logo({ light = false }: LogoProps) {
  return (
    <a
      href="#top"
      aria-label="MenuBot home"
      className="inline-flex items-center gap-2.5"
    >
      <span className="grid size-9 place-items-center rounded-xl bg-brand text-white shadow-[0_8px_24px_rgba(34,169,103,0.28)]">
        <Bot size={19} strokeWidth={2.4} aria-hidden="true" />
      </span>
      <span
        className={`text-[21px] font-bold tracking-[-0.04em] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        MenuBot<span className="text-brand">.</span>
      </span>
    </a>
  );
}
