import {
  BellRing,
  Check,
  ChevronLeft,
  MoreVertical,
  Paperclip,
  Send,
  ShoppingBag,
} from "lucide-react";

interface ChatMockupProps {
  compact?: boolean;
}

export function ChatMockup({ compact = false }: ChatMockupProps) {
  return (
    <div
      className={`relative mx-auto w-full overflow-hidden rounded-[2rem] border-[7px] border-[#183226] bg-[#e8efe9] shadow-[0_32px_80px_rgba(13,31,45,0.22)] ${
        compact ? "max-w-[440px]" : "max-w-[500px]"
      }`}
    >
      <div className="flex items-center gap-3 bg-white px-4 py-3.5">
        <ChevronLeft size={20} className="text-[#2aabee]" aria-hidden="true" />
        <div className="grid size-10 place-items-center rounded-full bg-brand text-white">
          <ShoppingBag size={19} aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-ink">MenuBot Bistro</p>
          <p className="text-[11px] text-brand">bot · online</p>
        </div>
        <MoreVertical size={19} className="text-ink/45" aria-hidden="true" />
      </div>

      <div className={`space-y-3 p-4 ${compact ? "min-h-[510px]" : "min-h-[540px]"}`}>
        <div className="mx-auto w-fit rounded-full bg-white/75 px-3 py-1 text-[10px] font-semibold text-ink/45 shadow-sm">
          Today
        </div>

        <Message>
          <p className="font-semibold">Welcome to MenuBot Bistro 👋</p>
          <p className="mt-1 text-ink/65">
            What would you like to do?
          </p>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            <ChatButton>🍽 View menu</ChatButton>
            <ChatButton>📅 Book a table</ChatButton>
          </div>
        </Message>

        <CustomerMessage>🍽 View menu</CustomerMessage>

        <Message>
          <p className="text-ink/65">Choose a category:</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <ChatButton>🍕 Pizza</ChatButton>
            <ChatButton>🥗 Salads</ChatButton>
            <ChatButton>🍝 Pasta</ChatButton>
            <ChatButton>🥤 Drinks</ChatButton>
          </div>
        </Message>

        <CustomerMessage>Margherita Pizza × 2</CustomerMessage>

        <Message>
          <div className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-orange/15 text-lg">
              🛵
            </span>
            <div>
              <p className="font-semibold">Delivery or pickup?</p>
              <p className="mt-0.5 text-xs text-ink/55">Your total is $25.80</p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            <ChatButton>Delivery</ChatButton>
            <ChatButton>Pickup</ChatButton>
          </div>
        </Message>

        <CustomerMessage>Delivery, please</CustomerMessage>

        <Message>
          <div className="flex items-center gap-2 text-brand-dark">
            <span className="grid size-6 place-items-center rounded-full bg-brand text-white">
              <Check size={14} strokeWidth={3} aria-hidden="true" />
            </span>
            <span className="font-bold">Order #1048 confirmed</span>
          </div>
          <p className="mt-2 text-xs leading-5 text-ink/55">
            Estimated arrival: 35–45 min. We&apos;ll keep you updated here.
          </p>
        </Message>
      </div>

      <div className="flex items-center gap-3 bg-white px-4 py-3">
        <Paperclip size={19} className="text-ink/35" aria-hidden="true" />
        <span className="flex-1 text-sm text-ink/30">Message</span>
        <span className="grid size-9 place-items-center rounded-full bg-[#2aabee] text-white">
          <Send size={16} fill="currentColor" aria-hidden="true" />
        </span>
      </div>

      {!compact ? (
        <>
          <div className="float-card absolute -right-3 top-28 hidden rounded-2xl border border-white/70 bg-white/95 p-3 shadow-xl sm:block">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-orange/15 text-orange">
                <BellRing size={17} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">
                  New order
                </p>
                <p className="text-xs font-bold text-ink">#1048 · $25.80</p>
              </div>
            </div>
          </div>
          <div className="float-card-delayed absolute -left-3 bottom-28 hidden rounded-2xl border border-white/70 bg-white/95 px-4 py-3 shadow-xl sm:block">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">
              Reply time
            </p>
            <p className="font-mono text-lg font-bold text-brand-dark">&lt; 3 sec</p>
          </div>
        </>
      ) : null}
    </div>
  );
}

function Message({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-[84%] rounded-2xl rounded-tl-md bg-white p-3 text-[13px] leading-5 text-ink shadow-sm">
      {children}
    </div>
  );
}

function CustomerMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="ml-auto w-fit max-w-[78%] rounded-2xl rounded-tr-md bg-[#d8f4c8] px-3 py-2 text-[13px] text-ink shadow-sm">
      {children}
      <span className="ml-2 text-[9px] text-[#4ea86b]">✓✓</span>
    </div>
  );
}

function ChatButton({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-lg border border-[#2aabee]/20 bg-[#eef8fd] px-2 py-1.5 text-center text-[11px] font-semibold text-[#218bc0]">
      {children}
    </span>
  );
}
