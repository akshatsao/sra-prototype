import { describe, expect, it } from "vitest";

import { buildWhatsAppUrl, normalizeWhatsAppNumber } from "@/lib/whatsapp";
import { company } from "@/config/site";

const complete = {
  name: "Meera Sharma",
  companyName: "",
  contactNumber: "9876543210",
  category: "Corporate Gifts",
  product: "Corporate Gift (Code: IDF2370)",
  quantity: "20",
  requirements: "Blue logo & Hindi text\nDeliver after 5pm",
};

describe("WhatsApp click-to-chat URL", () => {
  it("normalizes international phone punctuation and rejects invalid destinations", () => {
    expect(normalizeWhatsAppNumber("+91 (7942) 955-806")).toBe("917942955806");
    expect(() => normalizeWhatsAppNumber("07942955806")).toThrow(/international format/i);
    expect(() => normalizeWhatsAppNumber("91abc955806")).toThrow(/international format/i);
  });

  it("creates a single encoded text parameter and omits empty optional fields", () => {
    const url = new URL(buildWhatsAppUrl(complete));
    expect(url.href.startsWith(`https://wa.me/${company.whatsappNumber.replace(/\D/g, "")}?`)).toBe(
      true,
    );
    expect([...url.searchParams.keys()]).toEqual(["text"]);
    const message = url.searchParams.get("text") ?? "";
    expect(message).toContain("Name: Meera Sharma");
    expect(message).toContain("Product: Corporate Gift (Code: IDF2370)");
    expect(message).toContain("Blue logo & Hindi text\nDeliver after 5pm");
    expect(message).not.toContain("Company / organisation:");
    expect(message).not.toContain("undefined");
  });

  it("preserves Unicode, punctuation and each optional detail in the decoded text", () => {
    const url = new URL(
      buildWhatsAppUrl({
        ...complete,
        companyName: "विद्यालय & Co.",
        requirements: "नाम • सम्मान\nLine two = 50%",
        deliveryLocation: "Noida, Sector 10",
        additionalInfo: "Please call (not email).",
      }),
    );
    const message = url.searchParams.get("text") ?? "";
    expect(message).toContain("Company / organisation: विद्यालय & Co.");
    expect(message).toContain("नाम • सम्मान\nLine two = 50%");
    expect(message).toContain("Delivery location: Noida, Sector 10");
    expect(message).toContain("Additional details: Please call (not email).");
  });

  it("rejects an incomplete required enquiry", () => {
    expect(() => buildWhatsAppUrl({ ...complete, category: " " })).toThrow(
      /Product category is required/,
    );
  });

  it("rejects an invalid WhatsApp destination instead of producing a broken URL", () => {
    expect(() => buildWhatsAppUrl(complete, "00 123")).toThrow(/international format/i);
  });
});
