import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { QuoteForm } from "@/components/quote-form";
import { company } from "@/config/site";

afterEach(() => vi.restoreAllMocks());

describe("quote form", () => {
  it("preselects the selected product and its category", () => {
    render(<QuoteForm />);
    act(() =>
      window.dispatchEvent(
        new CustomEvent("quote-product", {
          detail: { category: "Crystal Trophies", product: "Crystal Trophies (Code: 9146)" },
        }),
      ),
    );
    expect(screen.getByLabelText(/product category/i)).toHaveValue("Crystal Trophies");
    expect(screen.getByLabelText(/product \(optional\)/i)).toHaveValue(
      "Crystal Trophies (Code: 9146)",
    );
  });

  it("prefills catalogue products that are not part of the legacy featured list", () => {
    render(<QuoteForm />);
    act(() =>
      window.dispatchEvent(
        new CustomEvent("quote-product", {
          detail: { category: "Trophies & Awards", product: "Star Trophy · PI-939" },
        }),
      ),
    );
    expect(screen.getByLabelText(/product category/i)).toHaveValue("Trophies & Awards");
    expect(screen.getByLabelText(/product \(optional\)/i)).toHaveValue("Star Trophy · PI-939");
  });

  it("announces required validation errors and does not open WhatsApp", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<QuoteForm />);
    fireEvent.click(screen.getByRole("button", { name: /send enquiry on whatsapp/i }));
    expect(screen.getAllByRole("alert")).toHaveLength(5);
    expect(open).not.toHaveBeenCalled();
  });

  it("opens a correctly encoded, multiline enquiry for review in WhatsApp", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<QuoteForm />);
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "अनन्या & Co" } });
    fireEvent.change(screen.getByLabelText(/contact number/i), {
      target: { value: "+91 98765 43210" },
    });
    fireEvent.change(screen.getByLabelText(/company \/ organisation/i), {
      target: { value: "SRA & Sons" },
    });
    fireEvent.change(screen.getByLabelText(/approximate quantity/i), { target: { value: "12" } });
    fireEvent.change(screen.getByLabelText(/product category/i), {
      target: { value: "Crystal Trophies" },
    });
    fireEvent.change(screen.getByLabelText(/product \(optional\)/i), {
      target: { value: "Crystal Trophies (Code: 9146)" },
    });
    fireEvent.change(screen.getByLabelText(/customisation \/ requirements/i), {
      target: { value: "Gold engraving &\nनाम plate" },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /send enquiry on whatsapp/i }));

    expect(open).toHaveBeenCalledTimes(1);
    const rawUrl = open.mock.calls[0]?.[0];
    expect(rawUrl).toBeTypeOf("string");
    const url = new URL(String(rawUrl));
    expect(url.origin + url.pathname).toBe(
      `https://wa.me/${company.whatsappNumber.replace(/\D/g, "")}`,
    );
    expect([...url.searchParams.keys()]).toEqual(["text"]);
    const message = url.searchParams.get("text") ?? "";
    expect(message).toContain("Name: अनन्या & Co");
    expect(message).toContain("Company / organisation: SRA & Sons");
    expect(message).toContain("Product category: Crystal Trophies");
    expect(message).toContain("Product: Crystal Trophies (Code: 9146)");
    expect(message).toContain("Gold engraving &\nनाम plate");
    expect(message).toContain("Contact number: +91 98765 43210");
    expect(screen.getByRole("link", { name: /open whatsapp enquiry/i })).toHaveAttribute(
      "rel",
      "noopener noreferrer",
    );
  });
});
