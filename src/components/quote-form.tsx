import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { company } from "@/config/site";

export interface QuoteFormDefaults {
  productOrCategory?: string;
  heading?: string;
  subtext?: string;
  submitLabel?: string;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  productOrCategory?: string;
  quantity?: string;
  requiredByDate?: string;
}

const PHONE_RE = /^[+\d][\d\s\-()]{6,17}$/;

function isPast(value: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(`${value}T00:00:00`) < today;
}

/**
 * Shared quotation enquiry form. Submission is simulated on the preview:
 * the success message must never claim the enquiry was emailed, stored or
 * delivered — it directs the buyer to the phone line for confirmation.
 */
export function QuoteForm({
  defaults = {},
  compact = false,
}: {
  defaults?: QuoteFormDefaults;
  compact?: boolean;
}) {
  const [values, setValues] = useState({
    name: "",
    phone: "",
    company: "",
    productOrCategory: defaults.productOrCategory ?? "",
    quantity: "",
    customisation: "",
    deliveryLocation: "",
    requiredByDate: "",
    additionalInfo: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const set =
    (field: keyof typeof values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [field]: e.target.value }));

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.phone.trim()) next.phone = "Please enter your phone number.";
    else if (!PHONE_RE.test(values.phone.trim())) next.phone = "Please enter a valid phone number.";
    if (!values.productOrCategory.trim())
      next.productOrCategory = "Tell us the product or category you need.";
    if (!values.quantity.trim()) {
      next.quantity = "Please enter an approximate quantity.";
    } else if (!/^\d+$/.test(values.quantity.trim()) || Number(values.quantity) <= 0) {
      next.quantity = "Quantity should be a number greater than zero.";
    }
    if (values.requiredByDate && isPast(values.requiredByDate))
      next.requiredByDate = "The required-by date cannot be in the past.";
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setStatus("submitting");
    // Simulated submission — no backend is configured on this site.
    window.setTimeout(() => setStatus("success"), 900);
  }

  const inputClass =
    "w-full rounded-sm border border-input bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30";

  const labelClass = "mb-1.5 block text-sm font-semibold text-foreground";

  const errorText = (msg?: string) =>
    msg ? (
      <p role="alert" className="mt-1 text-xs font-medium text-destructive">
        {msg}
      </p>
    ) : null;

  if (status === "success") {
    return (
      <div className="rounded-md border border-gold/40 bg-card p-8" role="status">
        <p className="eyebrow text-[0.65rem] text-gold-deep">Enquiry details ready</p>
        <h3 className="mt-3 font-display text-2xl font-semibold text-navy">
          Thank you, {values.name.split(" ")[0] || "there"}.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal">
          Your enquiry for <strong>{values.productOrCategory}</strong>
          {values.quantity ? ` (approx. ${values.quantity})` : ""} has been prepared. To place this
          enquiry directly, call{" "}
          <a href={company.phoneHref} className="font-semibold text-gold-deep">
            {company.phone}
          </a>
          .
        </p>
        <p className="mt-3 rounded-sm bg-muted p-3 text-xs leading-relaxed text-muted-foreground">
          Note: this website is currently a design preview — enquiries are not sent or stored
          online. Your details stay on this screen only; please share them over a call.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setValues((v) => ({
              ...v,
              name: "",
              phone: "",
              quantity: "",
              requiredByDate: "",
              additionalInfo: "",
            }));
          }}
          className="mt-6 text-sm font-semibold text-navy underline underline-offset-4 hover:text-gold-deep"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? "space-y-5" : "space-y-6"}
      aria-label="Quotation enquiry form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-name" className={labelClass}>
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="qf-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "qf-name-error" : undefined}
            className={inputClass}
            placeholder="Your full name"
          />
          <span id="qf-name-error">{errorText(errors.name)}</span>
        </div>
        <div>
          <label htmlFor="qf-phone" className={labelClass}>
            Phone <span aria-hidden="true">*</span>
          </label>
          <input
            id="qf-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "qf-phone-error" : undefined}
            className={inputClass}
            placeholder="e.g. 98XXXXXXXX"
          />
          <span id="qf-phone-error">{errorText(errors.phone)}</span>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-company" className={labelClass}>
            Company <span className="text-xs font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id="qf-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={set("company")}
            className={inputClass}
            placeholder="Your organisation"
          />
        </div>
        <div>
          <label htmlFor="qf-quantity" className={labelClass}>
            Approximate quantity <span aria-hidden="true">*</span>
          </label>
          <input
            id="qf-quantity"
            name="quantity"
            type="text"
            inputMode="numeric"
            required
            value={values.quantity}
            onChange={set("quantity")}
            aria-invalid={!!errors.quantity}
            aria-describedby={errors.quantity ? "qf-quantity-error" : undefined}
            className={inputClass}
            placeholder="e.g. 50"
          />
          <span id="qf-quantity-error">{errorText(errors.quantity)}</span>
        </div>
      </div>

      <div>
        <label htmlFor="qf-product" className={labelClass}>
          Product or category <span aria-hidden="true">*</span>
        </label>
        <input
          id="qf-product"
          name="productOrCategory"
          type="text"
          required
          value={values.productOrCategory}
          onChange={set("productOrCategory")}
          aria-invalid={!!errors.productOrCategory}
          aria-describedby={errors.productOrCategory ? "qf-product-error" : undefined}
          className={inputClass}
          placeholder="Product name and code, or a category"
        />
        <span id="qf-product-error">{errorText(errors.productOrCategory)}</span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-delivery" className={labelClass}>
            Delivery location{" "}
            <span className="text-xs font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id="qf-delivery"
            name="deliveryLocation"
            type="text"
            autoComplete="address-level2"
            value={values.deliveryLocation}
            onChange={set("deliveryLocation")}
            className={inputClass}
            placeholder="City / delivery address"
          />
        </div>
        <div>
          <label htmlFor="qf-date" className={labelClass}>
            Required by{" "}
            <span className="text-xs font-normal text-muted-foreground">(optional)</span>
          </label>
          <input
            id="qf-date"
            name="requiredByDate"
            type="date"
            value={values.requiredByDate}
            onChange={set("requiredByDate")}
            aria-invalid={!!errors.requiredByDate}
            aria-describedby={errors.requiredByDate ? "qf-date-error" : undefined}
            className={inputClass}
          />
          <span id="qf-date-error">{errorText(errors.requiredByDate)}</span>
        </div>
      </div>

      <div>
        <label htmlFor="qf-customisation" className={labelClass}>
          Customisation requirements
        </label>
        <textarea
          id="qf-customisation"
          name="customisation"
          rows={compact ? 2 : 3}
          value={values.customisation}
          onChange={set("customisation")}
          className={inputClass}
          placeholder="Engraving, printing, branding, colours — describe what you need"
        />
      </div>

      <div>
        <label htmlFor="qf-additional" className={labelClass}>
          Additional information
        </label>
        <textarea
          id="qf-additional"
          name="additionalInfo"
          rows={compact ? 2 : 3}
          value={values.additionalInfo}
          onChange={set("additionalInfo")}
          className={inputClass}
          placeholder="Anything else we should know about your requirement"
        />
      </div>

      <div className="flex flex-col gap-4 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center rounded-sm bg-navy px-8 py-3.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-gold-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting"
            ? "Preparing your enquiry…"
            : (defaults.submitLabel ?? "Request a Quote")}
        </button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Prefer to speak directly? Call{" "}
          <a href={company.phoneHref} className="font-semibold text-gold-deep">
            {company.phone}
          </a>
          . Not sure what to pick?{" "}
          <Link to="/products" className="font-semibold underline underline-offset-2">
            Browse the collection
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

export default QuoteForm;
