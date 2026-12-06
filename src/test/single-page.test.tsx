import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import App from "@/app";
import { featuredProducts } from "@/config/site";

describe("single-page public experience", () => {
  it("renders the landing page and keeps quote and collection actions in-page", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /celebrate achievements/i })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /a closer look at our collection/i }),
    ).toBeInTheDocument();
    expect(featuredProducts()).toHaveLength(6);
    expect(document.querySelectorAll(".product-card")).toHaveLength(6);
    expect(screen.getByRole("form", { name: /quotation enquiry form/i })).toBeInTheDocument();
    expect(document.querySelector('a[href="/products"]')).toBeNull();
    expect(document.querySelector('a[href="/request-quote"]')).toBeNull();
  });
});
