import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { QuoteForm } from "@/components/quote-form";

// Rule: an enquiry started from a product page automatically includes the
// product's name and code in the quotation form.
describe("Quote form enquiry prefill", () => {
  it("carries the product name and code into the product field", () => {
    render(
      <QuoteForm defaults={{ productOrCategory: "Crystal Trophies (Code: 9146)" }} />,
    );

    const field = screen.getByLabelText(/product or category/i);
    expect(field).toHaveValue("Crystal Trophies (Code: 9146)");
  });
});

describe("Quote form validation and feedback", () => {
  it("blocks submission and shows alerts when required fields are empty", async () => {
    const user = userEvent.setup();
    render(<QuoteForm />);

    await user.click(screen.getByRole("button", { name: /request a quote/i }));

    expect(await screen.findAllByRole("alert").then((a) => a.length)).toBeGreaterThan(0);
    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/tell us the product/i)).toBeInTheDocument();
  });

  it("shows a success state that never claims the enquiry was sent or stored", async () => {
    const user = userEvent.setup();
    render(<QuoteForm />);

    await user.type(screen.getByLabelText(/^name/i), "Test Buyer");
    await user.type(screen.getByLabelText(/^phone/i), "9876543210");
    await user.type(screen.getByLabelText(/product or category/i), "Plastic Trophy (Code: PCC-05)");
    await user.type(screen.getByLabelText(/approximate quantity/i), "25");
    await user.click(screen.getByRole("button", { name: /request a quote/i }));

    const notice = await screen.findByText(/not sent or stored online/i);
    expect(notice).toBeInTheDocument();
    expect(screen.queryByText(/has been emailed/i)).not.toBeInTheDocument();
  });
});
