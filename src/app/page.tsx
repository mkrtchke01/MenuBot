import {
  ArrowRight,
  BarChart3,
  BellRing,
  BookOpen,
  Bot,
  Building2,
  Check,
  CheckCircle2,
  ChefHat,
  CircleHelp,
  Clock3,
  Coffee,
  Database,
  Fish,
  Globe2,
  HeartHandshake,
  Layers3,
  MapPin,
  MessageCircleMore,
  PackageCheck,
  Pizza,
  PlugZap,
  Quote,
  Send,
  Sheet,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import { ChatMockup } from "@/components/chat-mockup";
import { DemoForm } from "@/components/demo-form";
import { Faq } from "@/components/faq";
import { Header } from "@/components/header";
import { Logo } from "@/components/logo";
import { SectionHeading } from "@/components/section-heading";

const problems = [
  {
    icon: MessageCircleMore,
    title: "Repetitive questions",
    text: "Opening hours, delivery zones, ingredients, and availability keep your team tied to chat.",
  },
  {
    icon: BellRing,
    title: "Orders get buried",
    text: "Unstructured messages are easy to miss during a busy lunch or dinner service.",
  },
  {
    icon: Clock3,
    title: "Slow response times",
    text: "Customers expect quick answers, even when every staff member is already occupied.",
  },
  {
    icon: BookOpen,
    title: "Manual reservations",
    text: "Back-and-forth booking messages create mistakes and take valuable time.",
  },
] as const;

const features = [
  {
    icon: UtensilsCrossed,
    title: "Digital menu",
    text: "Clear categories, item details, modifiers, pricing, and real-time availability.",
    color: "bg-orange/12 text-orange",
  },
  {
    icon: ShoppingBag,
    title: "Delivery & pickup",
    text: "Structured order flows with customer details, fulfillment choice, and totals.",
    color: "bg-brand/12 text-brand",
  },
  {
    icon: BookOpen,
    title: "Table reservations",
    text: "Collect date, time, party size, and contact details without message ping-pong.",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: CircleHelp,
    title: "Automated FAQs",
    text: "Answer common questions instantly with restaurant-approved information.",
    color: "bg-violet-500/10 text-violet-600",
  },
  {
    icon: BellRing,
    title: "Admin notifications",
    text: "Send complete order and reservation details to the right team in Telegram.",
    color: "bg-amber-500/12 text-amber-600",
  },
  {
    icon: HeartHandshake,
    title: "Contact collection",
    text: "Capture the customer information your team needs for reliable follow-up.",
    color: "bg-rose-500/10 text-rose-600",
  },
  {
    icon: Sheet,
    title: "Google Sheets",
    text: "Keep an organized, searchable record of incoming customer requests.",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: PlugZap,
    title: "CRM & API connections",
    text: "Pass clean data to your existing tools through webhooks and custom integrations.",
    color: "bg-cyan-500/10 text-cyan-600",
  },
  {
    icon: PackageCheck,
    title: "Order updates",
    text: "Keep customers informed from confirmation through preparation and delivery.",
    color: "bg-lime-500/12 text-lime-700",
  },
  {
    icon: MapPin,
    title: "Multi-location support",
    text: "Route customers and orders to the right branch from one consistent experience.",
    color: "bg-indigo-500/10 text-indigo-600",
  },
] as const;

const steps = [
  {
    number: "01",
    icon: Database,
    title: "Add your menu",
    text: "We structure your items, restaurant details, service zones, and business rules.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Customize the flows",
    text: "Choose how orders, reservations, FAQs, and customer details should work.",
  },
  {
    number: "03",
    icon: Send,
    title: "Launch the bot",
    text: "Share the Telegram link through your website, social pages, tables, and packaging.",
  },
  {
    number: "04",
    icon: Zap,
    title: "Receive requests",
    text: "Your team gets organized orders and bookings automatically in the tools you use.",
  },
] as const;

const useCases = [
  { icon: UtensilsCrossed, label: "Restaurants" },
  { icon: Coffee, label: "Cafes" },
  { icon: Pizza, label: "Pizza shops" },
  { icon: Fish, label: "Sushi bars" },
  { icon: ShoppingBag, label: "Food delivery" },
  { icon: ChefHat, label: "Dark kitchens" },
  { icon: Store, label: "Catering services" },
  { icon: Building2, label: "Multi-location" },
] as const;

const results = [
  { value: "Under 10 sec", label: "Typical automated reply", progress: "92%" },
  { value: "15–30%", label: "Fewer missed chat orders", progress: "72%" },
  { value: "4–8 hrs", label: "Staff time saved weekly", progress: "64%" },
  { value: "1 clear flow", label: "For every incoming order", progress: "85%" },
] as const;

const plans = [
  {
    name: "Starter",
    price: "$49",
    description: "A focused ordering assistant for one small food business.",
    featured: false,
    features: [
      "Digital menu",
      "Pickup order flow",
      "Telegram notifications",
      "Basic FAQ automation",
      "1 location",
    ],
  },
  {
    name: "Growth",
    price: "$99",
    description: "For busy restaurants ready to automate more customer journeys.",
    features: [
      "Everything in Starter",
      "Delivery & pickup",
      "Table reservations",
      "Google Sheets integration",
      "Order status updates",
      "Priority support",
    ],
    featured: true,
  },
  {
    name: "Pro",
    price: "$199",
    description: "Advanced workflows and integrations for growing hospitality brands.",
    featured: false,
    features: [
      "Everything in Growth",
      "Multiple locations",
      "CRM / API integrations",
      "Custom automation flows",
      "Team routing rules",
      "Launch assistance",
    ],
  },
] as const;

const testimonials = [
  {
    quote:
      "MenuBot made our ordering flow much easier to follow. During peak hours, the team receives complete orders instead of chasing missing details in chat.",
    name: "Maria Chen",
    role: "Owner, North Table Kitchen",
    initials: "MC",
  },
  {
    quote:
      "Customers already messaged us on Telegram. Turning that same channel into a structured reservation and FAQ assistant was a natural next step.",
    name: "Daniel Ortiz",
    role: "Manager, Corner & Coffee",
    initials: "DO",
  },
  {
    quote:
      "The Google Sheets connection gives us one simple view of every request. It is a practical automation that the whole team understood quickly.",
    name: "Elena Novak",
    role: "Founder, Slice District",
    initials: "EN",
  },
] as const;

export default function Home() {
  return (
    <main id="top" className="overflow-hidden">
      <Header />

      <section className="relative min-h-[860px] overflow-hidden bg-cream pt-32 lg:pt-40">
        <div className="grid-dots absolute inset-y-0 right-0 hidden w-[48%] opacity-45 lg:block" />
        <div className="absolute -left-40 top-36 size-96 rounded-full bg-mint blur-3xl" />
        <div className="absolute right-[10%] top-20 size-72 rounded-full bg-orange/10 blur-3xl" />

        <div className="container-shell relative grid items-center gap-16 pb-24 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          <div className="relative z-10">
            <span className="eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              Built for busy restaurants
            </span>
            <h1 className="display-title">
              Turn Telegram chats into{" "}
              <span className="relative whitespace-nowrap text-brand-dark">
                real orders.
                <svg
                  viewBox="0 0 300 16"
                  aria-hidden="true"
                  className="absolute -bottom-3 left-0 w-full text-orange"
                >
                  <path
                    d="M3 10C73 1 179 3 297 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-ink/60">
              MenuBot handles menus, delivery and pickup orders, table
              reservations, FAQs, and status updates—so your team can focus on
              service, not repetitive chat.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#demo"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-brand px-7 font-semibold text-white shadow-[0_16px_35px_rgba(34,169,103,0.28)] transition hover:-translate-y-1 hover:bg-brand-dark"
              >
                View live demo <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a
                href="#pricing"
                className="inline-flex h-14 items-center justify-center rounded-full border border-ink/12 bg-white px-7 font-semibold text-ink transition hover:-translate-y-1 hover:border-ink/30"
              >
                See pricing
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-ink/60">
              {["No app development", "Fast mobile ordering", "Human support ready"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={17} className="text-brand" aria-hidden="true" />
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="relative z-10 lg:translate-x-8">
            <div className="absolute inset-10 rounded-full bg-brand/15 blur-3xl" />
            <ChatMockup />
          </div>
        </div>

        <div className="border-y border-ink/8 bg-white/60 backdrop-blur">
          <div className="container-shell flex flex-col items-center justify-between gap-5 py-6 md:flex-row">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink/35">
              One bot, connected to the tools your team already uses
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-semibold text-ink/45">
              <span className="flex items-center gap-2">
                <Send size={18} /> Telegram
              </span>
              <span className="flex items-center gap-2">
                <Sheet size={18} /> Google Sheets
              </span>
              <span className="flex items-center gap-2">
                <Globe2 size={18} /> Webhooks
              </span>
              <span className="flex items-center gap-2">
                <Database size={18} /> CRM / POS
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <SectionHeading
              eyebrow="The daily problem"
              title={
                <>
                  Your busiest hour should not depend on{" "}
                  <span className="text-orange">manual chat.</span>
                </>
              }
              description="Customers want the speed of online ordering, while many independent restaurants still manage requests one message at a time."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {problems.map((problem) => (
                <article
                  key={problem.title}
                  className="group rounded-3xl border border-ink/8 bg-cream/70 p-6 transition hover:-translate-y-1 hover:border-orange/30 hover:shadow-xl"
                >
                  <span className="grid size-11 place-items-center rounded-2xl bg-white text-orange shadow-sm">
                    <problem.icon size={21} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold tracking-tight">{problem.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/55">{problem.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-navy py-24 text-white lg:py-28">
        <div className="soft-grid absolute inset-0 opacity-70" />
        <div className="container-shell relative grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="One connected solution"
              title={
                <>
                  A front-of-house assistant that is{" "}
                  <span className="text-[#8ce2b5]">always ready.</span>
                </>
              }
              description="MenuBot turns Telegram into a guided customer journey. Every request arrives with the details your team needs, in a consistent format."
              dark
            />
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {[
                "Menu browsing inside Telegram",
                "Structured orders and bookings",
                "Instant approved FAQ answers",
                "Automatic admin notifications",
                "Customer status updates",
                "Sheets, CRM, and API handoff",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-white/75">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                    <Check size={14} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 backdrop-blur sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
                    Today&apos;s activity
                  </p>
                  <p className="mt-1 text-2xl font-bold">Restaurant overview</p>
                </div>
                <span className="rounded-full bg-brand/15 px-3 py-1.5 text-xs font-semibold text-[#8ce2b5]">
                  Live
                </span>
              </div>
              <div className="mt-7 grid grid-cols-3 gap-3">
                {[
                  ["24", "Orders"],
                  ["7", "Bookings"],
                  ["96%", "Answered"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl bg-white/[0.07] p-4">
                    <p className="font-mono text-xl font-bold sm:text-2xl">{value}</p>
                    <p className="mt-1 text-[11px] text-white/40">{label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-white/[0.07] p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white/55">Requests by hour</span>
                  <span className="text-[#8ce2b5]">+12% this week</span>
                </div>
                <div className="mt-6 flex h-32 items-end gap-2">
                  {[35, 48, 40, 68, 56, 82, 72, 96, 78, 62, 46, 38].map(
                    (height, index) => (
                      <span
                        key={`${height}-${index}`}
                        className={`reveal-bar flex-1 rounded-t-sm ${
                          index === 7 ? "bg-orange" : "bg-brand/60"
                        }`}
                        style={{ height: `${height}%` }}
                      />
                    ),
                  )}
                </div>
              </div>
              <div className="mt-5 flex items-center gap-4 rounded-2xl border border-[#8ce2b5]/15 bg-[#8ce2b5]/8 p-4">
                <span className="grid size-11 place-items-center rounded-xl bg-brand text-white">
                  <Bot size={21} aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold">MenuBot handled 31 requests</p>
                  <p className="mt-0.5 text-xs text-white/40">Your team stepped in for 2</p>
                </div>
                <ShieldCheck size={21} className="text-[#8ce2b5]" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="section-pad bg-cream">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Everything in one bot"
            title="From first question to confirmed order."
            description="Build a smoother customer experience without forcing people through another download, account, or unfamiliar ordering portal."
            align="center"
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <article
                key={feature.title}
                className={`group rounded-3xl border border-ink/8 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_55px_rgba(16,35,28,0.09)] ${
                  index === 0 || index === 9 ? "lg:col-span-1" : ""
                }`}
              >
                <span
                  className={`grid size-12 place-items-center rounded-2xl ${feature.color}`}
                >
                  <feature.icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold tracking-tight">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/55">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="demo" className="section-pad bg-white">
        <div className="container-shell grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Telegram demo"
              title={
                <>
                  Ordering feels like a{" "}
                  <span className="text-brand">conversation.</span>
                </>
              }
              description="The customer chooses an item, selects delivery or pickup, shares contact details, and receives confirmation. The restaurant gets a clean, actionable notification."
            />

            <div className="mt-9 space-y-4">
              {[
                {
                  icon: ShoppingBag,
                  title: "Customer order",
                  text: "Items, modifiers, address, phone, and fulfillment method collected.",
                },
                {
                  icon: BellRing,
                  title: "Admin notification",
                  text: "A complete request is sent to the right restaurant team instantly.",
                },
                {
                  icon: PackageCheck,
                  title: "Status updates",
                  text: "Customers stay informed without repeatedly asking for an ETA.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 rounded-2xl border border-ink/8 p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint text-brand-dark">
                    <item.icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-ink/55">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-[2.5rem] bg-mint/65 p-5 sm:p-10">
            <div className="absolute right-8 top-8 size-16 rounded-full bg-orange/20 blur-xl" />
            <ChatMockup compact />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section-pad bg-cream">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Simple rollout"
            title="From menu file to working bot in four steps."
            description="The setup is designed around your current operations—not the other way around."
            align="center"
          />
          <div className="relative mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-11 hidden border-t border-dashed border-brand/30 lg:block" />
            {steps.map((step) => (
              <article key={step.number} className="relative rounded-3xl bg-white p-6 shadow-sm">
                <div className="relative z-10 flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-ink text-white">
                    <step.icon size={21} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-sm font-bold text-brand">{step.number}</span>
                </div>
                <h3 className="mt-8 text-xl font-bold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/55">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
            <SectionHeading
              eyebrow="Made for hospitality"
              title="One flexible foundation. Many food businesses."
              description="MenuBot can adapt the flow, tone, and integrations to different service models."
            />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {useCases.map((item) => (
                <article
                  key={item.label}
                  className="group rounded-2xl border border-ink/8 bg-cream/50 p-5 text-center transition hover:border-brand/30 hover:bg-mint/50"
                >
                  <item.icon
                    size={24}
                    className="mx-auto text-brand-dark transition group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm font-semibold">{item.label}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-navy py-24 text-white">
        <div className="absolute -left-28 top-10 size-80 rounded-full bg-brand/15 blur-3xl" />
        <div className="container-shell relative">
          <SectionHeading
            eyebrow="Practical impact"
            title="Less chat chaos. More organized service."
            description="Illustrative outcomes for a small restaurant after a focused automation rollout. Actual results depend on order volume, processes, and adoption."
            align="center"
            dark
          />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {results.map((result) => (
              <article
                key={result.label}
                className="rounded-3xl border border-white/10 bg-white/[0.055] p-6"
              >
                <p className="font-mono text-3xl font-bold text-[#8ce2b5]">
                  {result.value}
                </p>
                <p className="mt-2 min-h-10 text-sm leading-5 text-white/55">
                  {result.label}
                </p>
                <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand to-[#8ce2b5]"
                    style={{ width: result.progress }}
                  />
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-white/35">
            Example results only. Not a guarantee of performance.
          </p>
        </div>
      </section>

      <section id="pricing" className="section-pad bg-cream">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Clear pricing"
            title="Start with the automation you need."
            description="Fictional demo pricing shown for portfolio presentation. Final scope would depend on menu size, flows, and integrations."
            align="center"
          />
          <div className="mt-16 grid gap-5 lg:grid-cols-3 lg:items-center">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`relative rounded-[2rem] border p-7 ${
                  plan.featured
                    ? "border-brand bg-ink text-white shadow-[0_28px_70px_rgba(16,35,28,0.2)] lg:-translate-y-3 lg:p-8"
                    : "border-ink/8 bg-white text-ink"
                }`}
              >
                {plan.featured ? (
                  <span className="absolute -top-3 right-7 rounded-full bg-orange px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Most popular
                  </span>
                ) : null}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p
                  className={`mt-3 min-h-12 text-sm leading-6 ${
                    plan.featured ? "text-white/55" : "text-ink/55"
                  }`}
                >
                  {plan.description}
                </p>
                <div className="mt-7 flex items-end gap-1">
                  <span className="font-mono text-4xl font-bold">{plan.price}</span>
                  <span className={plan.featured ? "text-white/40" : "text-ink/40"}>
                    /mo
                  </span>
                </div>
                <div
                  className={`my-7 h-px ${
                    plan.featured ? "bg-white/10" : "bg-ink/8"
                  }`}
                />
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <span
                        className={`grid size-5 place-items-center rounded-full ${
                          plan.featured ? "bg-brand" : "bg-mint text-brand-dark"
                        }`}
                      >
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span className={plan.featured ? "text-white/75" : "text-ink/65"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-8 inline-flex h-12 w-full items-center justify-center rounded-xl font-semibold transition hover:-translate-y-0.5 ${
                    plan.featured
                      ? "bg-brand text-white hover:bg-brand-dark"
                      : "bg-ink text-white hover:bg-brand"
                  }`}
                >
                  Choose {plan.name}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Customer stories"
            title="Built around real restaurant workflows."
            description="Fictional testimonials created to demonstrate the finished landing page experience."
            align="center"
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="flex flex-col rounded-3xl border border-ink/8 bg-cream/50 p-7"
              >
                <Quote size={28} className="text-brand/40" fill="currentColor" aria-hidden="true" />
                <blockquote className="mt-6 flex-1 text-[15px] leading-7 text-ink/65">
                  “{testimonial.quote}”
                </blockquote>
                <div className="mt-8 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-ink text-sm font-bold text-white">
                    {testimonial.initials}
                  </span>
                  <div>
                    <p className="text-sm font-bold">{testimonial.name}</p>
                    <p className="mt-0.5 text-xs text-ink/45">{testimonial.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section-pad bg-cream">
        <div className="container-shell grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Questions before you get started."
              description="A quick overview of how the experience works for customers and restaurant teams."
            />
            <div className="mt-8 rounded-2xl bg-mint p-5">
              <p className="text-sm font-bold">Still have a question?</p>
              <p className="mt-1 text-sm leading-6 text-ink/55">
                Tell us about your current ordering flow and we&apos;ll map the best setup.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-dark"
              >
                Ask about your setup <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <Faq />
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-navy py-24 text-white lg:py-28">
        <div className="soft-grid absolute inset-0 opacity-50" />
        <div className="absolute -right-32 -top-32 size-96 rounded-full bg-brand/20 blur-3xl" />
        <div className="container-shell relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="eyebrow eyebrow-dark">Ready when you are</span>
            <h2 className="mt-6 max-w-xl text-4xl font-bold leading-[1.05] tracking-[-0.045em] sm:text-5xl">
              Make every Telegram message easier to handle.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-white/55">
              Show us how your restaurant works today. We&apos;ll outline a MenuBot
              flow for orders, reservations, customer questions, and team notifications.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {[
                [Clock3, "Quick setup review"],
                [Sparkles, "Tailored demo flow"],
                [ShieldCheck, "No commitment"],
                [BarChart3, "Clear next steps"],
              ].map(([Icon, label]) => {
                const BenefitIcon = Icon as typeof Clock3;
                return (
                  <div key={String(label)} className="flex items-center gap-3 text-sm text-white/65">
                    <BenefitIcon size={18} className="text-[#8ce2b5]" aria-hidden="true" />
                    {String(label)}
                  </div>
                );
              })}
            </div>
          </div>
          <DemoForm />
        </div>
      </section>

      <footer className="bg-[#091720] py-12 text-white">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-10 lg:flex-row">
            <div>
              <Logo light />
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/40">
                Telegram automation for restaurant orders, reservations, FAQs,
                and customer updates.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-14 gap-y-4 text-sm sm:grid-cols-3">
              {[
                ["Features", "#features"],
                ["Demo", "#demo"],
                ["How it works", "#how-it-works"],
                ["Pricing", "#pricing"],
                ["FAQ", "#faq"],
                ["Contact", "mailto:hello@menubot.demo"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="text-white/50 transition hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-white/30 sm:flex-row">
            <p>© 2026 MenuBot. Demo project created for portfolio purposes.</p>
            <div className="flex gap-5">
              <a href="#top" className="hover:text-white">
                Telegram
              </a>
              <a href="#top" className="hover:text-white">
                LinkedIn
              </a>
              <a href="#top" className="hover:text-white">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
