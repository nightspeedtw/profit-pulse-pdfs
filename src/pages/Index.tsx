import { Hero } from "@/components/Hero";
import { CategoryGrid } from "@/components/CategoryGrid";
import { ValueProps } from "@/components/ValueProps";
import { ProductGrid } from "@/components/ProductGrid";
import { CtaBanner } from "@/components/CtaBanner";
import { HomeFaq } from "@/components/HomeFaq";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Index = () => (
  <>
    <Hero />

    {/* Featured products */}
    <section className="container py-20">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          {/* CRO 2026-12-12 (kpi-brain 1906): this grid uses list-storefront's default sort, which is
              newest first (listed_at), not sales. "Trending / this week's best sellers" was a sales
              claim the data does not back, so the heading now says what the grid really shows. */}
          <p className="font-mono uppercase tracking-widest text-xs mb-3">[ New in the library ]</p>
          <h2 className="font-display text-4xl lg:text-5xl uppercase">
            Just <span className="underline-brutal">added</span>.
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl">
            The newest printable PDFs. Each card shows its price; you download right after payment.
          </p>
        </div>
        <Link
          to="/library"
          className="inline-flex items-center gap-2 min-h-11 font-display uppercase text-sm tracking-wider underline-offset-4 hover:underline"
        >
          See all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <ProductGrid
        limit={8}
        emptyTitle="New PDFs are on their way"
        emptyMessage="Browse the categories below to find a printable PDF for your topic."
      />
    </section>

    <ValueProps />

    <CategoryGrid />

    <HomeFaq />

    <CtaBanner />
  </>
);

export default Index;
