import { Zap, Lock, RefreshCcw, Library } from "lucide-react";

// CRO 2026-12-26 (kpi-brain 1b4089ef, action 1906): the old tiles promised per-purchase fingerprinting
// (no download function watermarks files) and "reviewed by topic specialists worldwide" (not backed by
// any data here). Each tile now repeats a fact the site already states: Paddle checkout + refunds
// (refund policy, FAQ), the 30-day window (refund policy) and the account library (prerendered home copy).
const FEATURES = [
  {
    icon: Zap,
    title: "Instant delivery",
    body: "Download your PDF the second your payment clears. No waiting, no shipping.",
  },
  {
    icon: Lock,
    title: "Secure checkout",
    body: "Paddle, our Merchant of Record, processes every payment and handles refunds.",
  },
  {
    icon: RefreshCcw,
    title: "30-day refund",
    body: "Not what you expected? Request a full refund within 30 days of your order.",
  },
  {
    icon: Library,
    title: "Download again later",
    body: "Your purchases stay in your account library, so you can download them again any time.",
  },
];

export const ValueProps = () => (
  <section className="bg-foreground text-background border-y-2 border-foreground">
    <div className="container py-16 lg:py-20">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {FEATURES.map((f) => (
          <div key={f.title} className="border-l-2 border-highlight pl-5">
            <f.icon className="h-8 w-8 text-highlight mb-4" strokeWidth={2} />
            <h3 className="font-display text-xl uppercase mb-2">{f.title}</h3>
            <p className="text-background/70 text-sm leading-relaxed">{f.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
