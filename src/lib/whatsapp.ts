import { company } from "@/config/site";

interface QuoteEnquiry {
  name: string;
  companyName?: string;
  contactNumber: string;
  category: string;
  product?: string;
  quantity: string;
  requirements?: string;
  deliveryLocation?: string;
  requiredByDate?: string;
  additionalInfo?: string;
}

export function normalizeWhatsAppNumber(value: string): string {
  const number = value.trim().replace(/[\s()+.-]/g, "");
  if (!/^\d{8,15}$/.test(number) || number.startsWith("0")) {
    throw new Error("The WhatsApp number is not configured in international format.");
  }
  return number;
}

function nonEmpty(label: string, value: string | undefined): string | undefined {
  const clean = value?.trim();
  return clean ? `${label}: ${clean}` : undefined;
}

export function buildWhatsAppUrl(enquiry: QuoteEnquiry, number = company.whatsappNumber): string {
  const required = [
    ["Full name", enquiry.name],
    ["Contact number", enquiry.contactNumber],
    ["Product category", enquiry.category],
    ["Quantity", enquiry.quantity],
  ] as const;
  const missing = required.find(([, value]) => !value.trim());
  if (missing) throw new Error(`${missing[0]} is required to prepare the enquiry.`);

  const message = [
    `Quote enquiry — ${company.name}`,
    `Name: ${enquiry.name.trim()}`,
    nonEmpty("Company / organisation", enquiry.companyName),
    `Contact number: ${enquiry.contactNumber.trim()}`,
    `Product category: ${enquiry.category.trim()}`,
    nonEmpty("Product", enquiry.product),
    `Quantity: ${enquiry.quantity.trim()}`,
    nonEmpty("Customisation / requirements", enquiry.requirements),
    nonEmpty("Delivery location", enquiry.deliveryLocation),
    nonEmpty("Required by", enquiry.requiredByDate),
    nonEmpty("Additional details", enquiry.additionalInfo),
  ]
    .filter((line): line is string => Boolean(line))
    .join("\n");

  const url = new URL(`https://wa.me/${normalizeWhatsAppNumber(number)}`);
  url.searchParams.set("text", message);
  return url.toString();
}
