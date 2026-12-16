import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import App from "@/app";

describe("single-page public experience", () => {
  it("renders the landing page and keeps quote and collection actions in-page", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /celebrate achievements/i })).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /a closer look at our collection/i }),
    ).not.toBeInTheDocument();
    expect(document.querySelector(".product-card")).toBeNull();
    expect(screen.getByRole("form", { name: /quotation enquiry form/i })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Trophies & Awards" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Corporate Gifts" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Display Systems" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Product categories" })).toBeInTheDocument();
    expect(document.querySelectorAll("section#trophies img")).toHaveLength(4);
    expect(document.querySelectorAll("section#corporate-gifts img")).toHaveLength(4);
    expect(document.querySelectorAll("section#display-systems img")).toHaveLength(4);
    expect(document.querySelector('a[href="/products"]')).toBeNull();
    expect(document.querySelector('a[href="/request-quote"]')).toBeNull();
  });
});
