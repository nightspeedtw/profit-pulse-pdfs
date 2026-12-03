import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// kpi-brain 2026-12-03 (cro, SecretPDF home): the old banner promised a "launch discount" and
// "25% off for subscribers" with an email field that saved nothing, and its button only opened the
// library. No subscriber discount exists in the code, so the banner now states only real terms
// (instant download, 30-day money-back from /refund-policy) and leads to the library.
export const CtaBanner = () => (
  <section className="container py-20">
    <div className="relative border-2 border-foreground bg-accent text-accent-foreground overflow-hidden shadow-brutal-lg">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 20px, currentColor 20px, currentColor 22px)",
        }}
      />
      <div className="relative grid lg:grid-cols-[1.5fr_1fr] gap-8 p-10 lg:p-16 items-center">
        <div>
          <p className="font-mono uppercase text-xs tracking-widest mb-4 opacity-80">[ Your next PDF ]</p>
          <h2 className="font-display text-4xl lg:text-6xl uppercase leading-[0.95]">
            Pick a PDF,
            <br />
            <span className="bg-highlight text-highlight-foreground px-2">print it</span> today.
          </h2>
          <p className="text-base lg:text-lg mt-6 opacity-90 max-w-xl">
            Download right after payment and print as many copies as you need. If it is not what you
            expected, you can ask for a full refund within 30 days.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Link
            to="/library"
            className="h-14 inline-flex items-center justify-center gap-2 bg-foreground text-background font-display uppercase tracking-wider border-2 border-foreground hover:bg-background hover:text-foreground transition-colors"
          >
            Browse the Library
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            to="/refund-policy"
            className="text-xs font-mono opacity-80 text-center underline underline-offset-4 hover:opacity-100"
          >
            Read the 30-day refund policy
          </Link>
        </div>
      </div>
    </div>
  </section>
);
