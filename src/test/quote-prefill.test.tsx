import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { QuoteForm } from "@/components/quote-form";

function renderForm(ui: ReactNode) {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: ["/request-quote"] }),
  });
  return render(<RouterProvider router={router}>{ui}</RouterProvider>);
}

// Rule: an enquiry started from a product page automatically includes the
// product's name and code in the quotation form.
describe("Quote form enquiry prefill", () => {
  it("carries the product name and code into the product field", () => {
    renderForm(
      <QuoteForm defaults={{ productOrCategory: "Crystal Trophies (Code: 9146)" }} />,
    );

    const field = screen.getByLabelText(/product or category/i);
    expect(field).toHaveValue("Crystal Trophies (Code: 9146)");
  });
});

describe("Quote form validation and feedback", () => {
  it("blocks submission and shows alerts when required fields are empty", () => {
    renderForm(<QuoteForm />);

    fireEvent.click(screen.getByRole("button", { name: /request a quote/i }));

    expect(screen.getAllByRole("alert").length).toBeGreaterThan(0);
    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/tell us the product/i)).toBeInTheDocument();
  });

  it("shows a success state that never claims the enquiry was sent or stored", async () => {
    renderForm(<QuoteForm />);

    fireEvent.change(screen.getByLabelText(/^name/i), { target: { value: "Test Buyer" } });
    fireEvent.change(screen.getByLabelText(/^phone/i), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByLabelText(/product or category/i), {
      target: { value: "Plastic Trophy (Code: PCC-05)" },
    });
    fireEvent.change(screen.getByLabelText(/approximate quantity/i), {
      target: { value: "25" },
    });
    fireEvent.click(screen.getByRole("button", { name: /request a quote/i }));

    await waitFor(() => {
      expect(screen.getByText(/not sent or stored online/i)).toBeInTheDocument();
      expect(screen.queryByText(/has been emailed/i)).not.toBeInTheDocument();
    });
  }, 10000);
});

// Silence unused import if waitFor is tree-shaken by the test env.
void waitFor;
