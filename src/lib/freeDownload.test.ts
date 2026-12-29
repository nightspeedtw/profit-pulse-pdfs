import { describe, expect, it } from "vitest";
import { checkoutPathFromDownloadError } from "./freeDownload";

describe("checkoutPathFromDownloadError (Buy button on a priced kids book)", () => {
  it("sends a 402 payment_required answer to the kids checkout page", () => {
    expect(
      checkoutPathFromDownloadError(402, { error: "payment_required", checkout_path: "/kids/checkout/3f2a9c1e-0b7d-4c1a-9e2f-1a2b3c4d5e6f" }),
    ).toBe("/kids/checkout/3f2a9c1e-0b7d-4c1a-9e2f-1a2b3c4d5e6f");
  });

  it("ignores other errors and any path that is not the site's own kids checkout", () => {
    expect(checkoutPathFromDownloadError(400, { checkout_path: "/kids/checkout/abc" })).toBeNull();
    expect(checkoutPathFromDownloadError(402, { error: "payment_required" })).toBeNull();
    expect(checkoutPathFromDownloadError(402, { checkout_path: "https://evil.example/kids/checkout/abc" })).toBeNull();
    expect(checkoutPathFromDownloadError(402, { checkout_path: "//evil.example" })).toBeNull();
    expect(checkoutPathFromDownloadError(402, null)).toBeNull();
    expect(checkoutPathFromDownloadError(undefined, undefined)).toBeNull();
  });
});
