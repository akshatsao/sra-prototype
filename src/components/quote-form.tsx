import { useEffect, useState, type FormEvent } from "react";

import { categories, company, featuredProducts, siteContent } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface QuoteFormDefaults {
  category?: string;
  product?: string;
  submitLabel?: string;
}

interface QuoteValues {
  name: string;
  companyName: string;
  contactNumber: string;
  category: string;
  product: string;
  quantity: string;
  requirements: string;
  deliveryLocation: string;
  requiredByDate: string;
  additionalInfo: string;
}

type FieldName = keyof QuoteValues;
type FieldErrors = Partial<Record<FieldName | "whatsapp" | "privacy", string | undefined>>;
type EnquiryStatus = "idle" | "ready";

const PHONE_RE = /^[+\d][\d\s\-()]{6,17}$/;

const blankValues = (defaults: QuoteFormDefaults): QuoteValues => ({
  name: "",
  companyName: "",
  contactNumber: "",
  category: defaults.category ?? "",
  product: defaults.product ?? "",
  quantity: "",
  requirements: "",
  deliveryLocation: "",
  requiredByDate: "",
  additionalInfo: "",
});

export function QuoteForm({
  defaults = {},
  compact = false,
}: {
  defaults?: QuoteFormDefaults;
  compact?: boolean;
}) {
  const [values, setValues] = useState<QuoteValues>(() => blankValues(defaults));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<EnquiryStatus>("idle");
  const [whatsAppUrl, setWhatsAppUrl] = useState("");
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);
  const copy = siteContent.quoteForm;
  const productOptions = featuredProducts();

  useEffect(() => {
    const prefill = (event: Event) => {
      const detail = (event as CustomEvent<{ category: string; product: string }>).detail;
      if (!detail) return;
      setValues((current) => ({ ...current, category: detail.category, product: detail.product }));
      setErrors((current) => {
        const { category: _categoryError, ...remaining } = current;
        return remaining;
      });
      document.getElementById("qf-name")?.focus({ preventScroll: true });
    };
    window.addEventListener("quote-product", prefill);
    return () => window.removeEventListener("quote-product", prefill);
  }, []);

  const set =
    (field: FieldName) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!values.name.trim()) next.name = "Please enter your full name.";
    if (!values.contactNumber.trim()) next.contactNumber = "Please enter your contact number.";
    else if (!PHONE_RE.test(values.contactNumber.trim()))
      next.contactNumber = "Please enter a valid contact number.";
    if (!values.category) next.category = "Please choose a product category.";
    if (!privacyAcknowledged) next.privacy = "Please acknowledge the Privacy Policy to continue.";
    if (!values.quantity.trim()) next.quantity = "Please enter an approximate quantity.";
    else if (!/^\d+$/.test(values.quantity.trim()) || Number(values.quantity) <= 0)
      next.quantity = "Quantity must be a number greater than zero.";
    if (values.requiredByDate) {
      const requested = new Date(`${values.requiredByDate}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (requested < today) next.requiredByDate = "The required-by date cannot be in the past.";
    }
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "ready") return;
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      document.getElementById(`qf-${Object.keys(nextErrors)[0]}`)?.focus({ preventScroll: false });
      return;
    }
    try {
      const url = buildWhatsAppUrl({
        name: values.name,
        companyName: values.companyName,
        contactNumber: values.contactNumber,
        category: values.category,
        product: values.product,
        quantity: values.quantity,
        requirements: values.requirements,
        deliveryLocation: values.deliveryLocation,
        requiredByDate: values.requiredByDate,
        additionalInfo: values.additionalInfo,
      });
      setWhatsAppUrl(url);
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("ready");
    } catch (error) {
      setErrors({
        whatsapp:
          error instanceof Error ? error.message : "WhatsApp enquiry could not be prepared.",
      });
    }
  }

  const inputClass =
    "w-full rounded-sm border border-input bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30";
  const labelClass = "mb-1.5 block text-sm font-semibold text-foreground";
  const errorText = (field: FieldName | "whatsapp") =>
    errors[field] ? (
      <p
        id={`qf-${field}-error`}
        role="alert"
        className="mt-1 text-xs font-medium text-destructive"
      >
        {errors[field]}
      </p>
    ) : null;

  if (status === "ready") {
    return (
      <div
        className="rounded-md border border-gold/40 bg-card p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <p className="eyebrow text-[0.65rem] text-gold-deep">{copy.preparedEyebrow}</p>
        <h3 className="mt-3 font-display text-2xl font-semibold text-navy">
          Thank you, {values.name.trim().split(/\s+/)[0]}.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal">{copy.sentInstructions}</p>
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex rounded-sm bg-navy px-6 py-3 text-sm font-semibold text-ivory hover:bg-gold-deep"
        >
          Open WhatsApp enquiry
        </a>
        <p className="mt-3 text-xs text-muted-foreground">{copy.fallbackInstructions}</p>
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
            {copy.labels.name} <span aria-hidden="true">*</span>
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
            placeholder={copy.placeholders.name}
          />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="qf-contactNumber" className={labelClass}>
            {copy.labels.contactNumber} <span aria-hidden="true">*</span>
          </label>
          <input
            id="qf-contactNumber"
            name="contactNumber"
            type="tel"
            autoComplete="tel"
            required
            value={values.contactNumber}
            onChange={set("contactNumber")}
            aria-invalid={!!errors.contactNumber}
            aria-describedby={errors.contactNumber ? "qf-contactNumber-error" : undefined}
            className={inputClass}
            placeholder={copy.placeholders.contactNumber}
          />
          {errorText("contactNumber")}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-companyName" className={labelClass}>
            {copy.labels.companyName}{" "}
            <span className="text-xs font-normal text-muted-foreground">
              {copy.labels.optional}
            </span>
          </label>
          <input
            id="qf-companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            value={values.companyName}
            onChange={set("companyName")}
            className={inputClass}
            placeholder={copy.placeholders.companyName}
          />
        </div>
        <div>
          <label htmlFor="qf-quantity" className={labelClass}>
            {copy.labels.quantity} <span aria-hidden="true">*</span>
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
            placeholder={copy.placeholders.quantity}
          />
          {errorText("quantity")}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-category" className={labelClass}>
            {copy.labels.category} <span aria-hidden="true">*</span>
          </label>
          <select
            id="qf-category"
            name="category"
            required
            value={values.category}
            onChange={set("category")}
            aria-invalid={!!errors.category}
            aria-describedby={errors.category ? "qf-category-error" : undefined}
            className={inputClass}
          >
            <option value="">{copy.placeholders.category}</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
          {errorText("category")}
        </div>
        <div>
          <label htmlFor="qf-product" className={labelClass}>
            {copy.labels.product}{" "}
            <span className="text-xs font-normal text-muted-foreground">
              {copy.labels.optional}
            </span>
          </label>
          <select
            id="qf-product"
            name="product"
            value={values.product}
            onChange={set("product")}
            className={inputClass}
          >
            <option value="">{copy.placeholders.product}</option>
            {values.product &&
              !productOptions.some(
                (product) => `${product.name} (Code: ${product.code})` === values.product,
              ) && <option value={values.product}>{values.product}</option>}
            {productOptions.map((product) => (
              <option key={product.slug} value={`${product.name} (Code: ${product.code})`}>
                {product.name} · {product.code}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-deliveryLocation" className={labelClass}>
            {copy.labels.deliveryLocation}{" "}
            <span className="text-xs font-normal text-muted-foreground">
              {copy.labels.optional}
            </span>
          </label>
          <input
            id="qf-deliveryLocation"
            name="deliveryLocation"
            type="text"
            autoComplete="address-level2"
            value={values.deliveryLocation}
            onChange={set("deliveryLocation")}
            className={inputClass}
            placeholder={copy.placeholders.deliveryLocation}
          />
        </div>
        <div>
          <label htmlFor="qf-requiredByDate" className={labelClass}>
            {copy.labels.requiredByDate}{" "}
            <span className="text-xs font-normal text-muted-foreground">
              {copy.labels.optional}
            </span>
          </label>
          <input
            id="qf-requiredByDate"
            name="requiredByDate"
            type="date"
            value={values.requiredByDate}
            onChange={set("requiredByDate")}
            aria-invalid={!!errors.requiredByDate}
            aria-describedby={errors.requiredByDate ? "qf-requiredByDate-error" : undefined}
            className={inputClass}
          />
          {errorText("requiredByDate")}
        </div>
      </div>
      <div>
        <label htmlFor="qf-requirements" className={labelClass}>
          {copy.labels.requirements}{" "}
          <span className="text-xs font-normal text-muted-foreground">{copy.labels.optional}</span>
        </label>
        <textarea
          id="qf-requirements"
          name="requirements"
          rows={compact ? 2 : 3}
          value={values.requirements}
          onChange={set("requirements")}
          className={inputClass}
          placeholder={copy.placeholders.requirements}
        />
      </div>
      <div>
        <label htmlFor="qf-additionalInfo" className={labelClass}>
          {copy.labels.additionalInfo}{" "}
          <span className="text-xs font-normal text-muted-foreground">{copy.labels.optional}</span>
        </label>
        <textarea
          id="qf-additionalInfo"
          name="additionalInfo"
          rows={2}
          value={values.additionalInfo}
          onChange={set("additionalInfo")}
          className={inputClass}
          placeholder={copy.placeholders.additionalInfo}
        />
      </div>
      {errors.whatsapp && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {errors.whatsapp}
        </p>
      )}
      <div>
        <label className="flex items-start gap-3 text-xs leading-relaxed text-charcoal">
          <input
            type="checkbox"
            name="privacyAcknowledgement"
            checked={privacyAcknowledged}
            onChange={(event) => {
              setPrivacyAcknowledged(event.target.checked);
              setErrors((current) => ({ ...current, privacy: undefined }));
            }}
            aria-invalid={!!errors.privacy}
            aria-describedby={errors.privacy ? "qf-privacy-error" : undefined}
            className="mt-0.5 size-4 shrink-0 accent-navy"
          />
          <span>
            {copy.privacyAcknowledgement.split("Privacy Policy")[0]}
            <a
              href="/privacy-policy"
              className="font-semibold text-gold-deep underline underline-offset-2"
            >
              Privacy Policy
            </a>
            {copy.privacyAcknowledgement.split("Privacy Policy").slice(1).join("Privacy Policy")}
          </span>
        </label>
        {errors.privacy && (
          <p
            id="qf-privacy-error"
            role="alert"
            className="mt-2 text-xs font-medium text-destructive"
          >
            {errors.privacy}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-4 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-sm bg-navy px-8 py-3.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-gold-deep"
        >
          {defaults.submitLabel ?? copy.submitLabel}
        </button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {copy.callPrompt}{" "}
          <a href={company.phoneHref} className="font-semibold text-gold-deep">
            {company.displayPhone}
          </a>
          . WhatsApp opens with your message ready for you to review and send.
        </p>
      </div>
    </form>
  );
}
