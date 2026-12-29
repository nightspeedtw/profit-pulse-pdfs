import { useEffect, useState } from "react";
import { fetchStorefront, type StorefrontEbook } from "@/lib/storefront";
import { ProductCard } from "./ProductCard";
import { FileText, Loader2, RefreshCcw } from "lucide-react";

interface ProductGridProps {
  category?: string;
  q?: string;
  limit?: number;
  emptyTitle?: string;
  emptyMessage?: string;
}

export const ProductGrid = ({
  category,
  q,
  limit = 12,
  emptyTitle = "No products yet",
  emptyMessage = "Nothing here yet. Browse the other categories or check back soon.",
}: ProductGridProps) => {
  const [products, setProducts] = useState<StorefrontEbook[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchStorefront({ limit, category, q })
      .then((data) => !cancelled && setProducts(data))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [category, q, limit, attempt]);

  if (loading) {
    return (
      <div className="py-24 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }
  if (error) {
    // Shoppers see a way forward, not a raw network error (the message stays for support in data-error).
    return (
      <div role="alert" data-error={error} className="py-12 border-2 border-foreground bg-highlight p-6 text-center">
        <h3 className="font-display text-2xl uppercase mb-2">The PDFs did not load</h3>
        <p className="text-muted-foreground max-w-md mx-auto mb-6">
          Please try again, or email{" "}
          <a className="underline" href="mailto:support@secretpdf.co">support@secretpdf.co</a> and we will help you find your PDF.
        </p>
        <button
          type="button"
          onClick={() => setAttempt((n) => n + 1)}
          className="inline-flex items-center gap-2 h-12 px-6 bg-accent text-accent-foreground font-display uppercase tracking-wider border-2 border-foreground shadow-brutal"
        >
          <RefreshCcw className="h-4 w-4" /> Try again
        </button>
      </div>
    );
  }
  if (products.length === 0) {
    return (
      <div className="py-16 border-2 border-dashed border-foreground text-center px-6">
        <div className="mx-auto mb-4 h-16 w-16 border-2 border-foreground flex items-center justify-center">
          <FileText className="h-8 w-8" />
        </div>
        <h3 className="font-display text-2xl uppercase mb-2">{emptyTitle}</h3>
        <p className="text-muted-foreground max-w-md mx-auto">{emptyMessage}</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
};
