import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

/**
 * Pure helper (tested). The free-download endpoint answers 402 with `checkout_path` for a priced kids / coloring
 * book (since #13 it no longer serves those without payment). The product page's "Buy · $x" button calls this
 * function, so a buyer used to see the generic "Edge Function returned a non-2xx status code" toast and never
 * reached checkout. Return the checkout page to open instead; only the site's own kids checkout route is accepted.
 */
export function checkoutPathFromDownloadError(status: number | undefined, body: unknown): string | null {
  if (status !== 402 || !body || typeof body !== "object") return null;
  const path = (body as { checkout_path?: unknown }).checkout_path;
  return typeof path === "string" && /^\/kids\/checkout\/[A-Za-z0-9-]+$/.test(path) ? path : null;
}

async function readErrorResponse(error: unknown): Promise<{ status?: number; body?: unknown }> {
  const ctx = (error as { context?: unknown } | null)?.context;
  if (!(ctx instanceof Response)) return {};
  try {
    return { status: ctx.status, body: await ctx.clone().json() };
  } catch {
    return { status: ctx.status };
  }
}

export async function freeDownload(ebookId: string, title?: string) {
  const t = toast.loading(`Preparing ${title ?? "download"}…`);
  try {
    const { data, error } = await supabase.functions.invoke("free-download", {
      body: { ebook_id: ebookId },
    });
    if (error) {
      const { status, body } = await readErrorResponse(error);
      const checkoutPath = checkoutPathFromDownloadError(status, body);
      if (checkoutPath) {
        toast.dismiss(t);
        window.location.assign(checkoutPath);
        return;
      }
    }
    if (error || !data?.url) throw new Error(error?.message || data?.error || "Download failed");
    window.open(data.url, "_blank");
    toast.success("Download started", { id: t });
  } catch (e) {
    toast.error((e as Error).message, { id: t });
  }
}
