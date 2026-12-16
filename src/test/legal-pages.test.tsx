import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LegalPage } from "@/components/legal-page";
import { SiteFooter } from "@/components/site-footer";

describe("legal information pages", () => {
  it.each([
    ["/privacy-policy", "Privacy Policy"],
    ["/cookie-policy", "Cookie Policy"],
    ["/terms-and-conditions", "Terms & Conditions"],
  ])("renders %s", (path, title) => {
    render(<LegalPage path={path} />);
    expect(screen.getByRole("heading", { level: 1, name: title })).toBeInTheDocument();
  });

  it("links the footer to all policy pages and the quote form", () => {
    render(<SiteFooter />);
    expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute(
      "href",
      "/privacy-policy",
    );
    expect(screen.getByRole("link", { name: "Cookie Policy" })).toHaveAttribute(
      "href",
      "/cookie-policy",
    );
    expect(screen.getByRole("link", { name: "Terms & Conditions" })).toHaveAttribute(
      "href",
      "/terms-and-conditions",
    );
    expect(screen.getByRole("link", { name: "Contact Us" })).toHaveAttribute("href", "/#quote");
  });
});
