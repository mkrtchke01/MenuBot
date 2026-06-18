"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

const questions = [
  {
    question: "Does this require customers to install anything?",
    answer:
      "Customers only need Telegram, which many already use daily. They open your bot from a link or QR code and can order immediately—no separate app or account setup.",
  },
  {
    question: "Can I customize the menu?",
    answer:
      "Yes. Categories, items, prices, modifiers, availability, photos, and descriptions can all be adapted to your restaurant and updated as your menu changes.",
  },
  {
    question: "Can the bot handle delivery and pickup?",
    answer:
      "Yes. You can offer either or both, collect delivery addresses, define pickup instructions, and set different ordering rules for each flow.",
  },
  {
    question: "Can I receive orders in Telegram?",
    answer:
      "Yes. New orders can be sent directly to a private Telegram group or manager account, with customer details, items, total, and fulfillment method.",
  },
  {
    question: "Can it connect to Google Sheets or a CRM?",
    answer:
      "Yes. MenuBot can pass structured order and customer data to Google Sheets, supported CRMs, or custom systems through API and webhook integrations.",
  },
  {
    question: "How long does setup take?",
    answer:
      "A focused single-location setup can usually be prepared in several business days. More complex menus, multiple locations, or custom integrations require additional time.",
  },
] as const;

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {questions.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="text-base font-semibold text-ink sm:text-lg">
                {item.question}
              </span>
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-full transition ${
                  isOpen ? "rotate-180 bg-brand text-white" : "bg-white text-ink"
                }`}
              >
                <ChevronDown size={17} aria-hidden="true" />
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                isOpen
                  ? "grid-rows-[1fr] pb-6 opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pr-10 leading-7 text-ink/60">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
