import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { InteractiveHeroShowcase } from "@/components/interactive-hero-showcase";

describe("interactive hero showcase", () => {
  it("supports keyboard tilt and restores the neutral view from its reset button", async () => {
    render(<InteractiveHeroShowcase />);
    const visual = screen.getByRole("img", { name: /interactive arrangement/i });
    const plane = visual.querySelector<HTMLElement>(".hero-showcase-plane");

    expect(visual).toHaveAttribute("tabindex", "0");
    expect(screen.getByText(/move, drag or use arrow keys/i)).toBeInTheDocument();
    fireEvent.keyDown(visual, { key: "ArrowRight" });
    await waitFor(() => expect(plane?.style.getPropertyValue("--tilt-y")).not.toBe(""));

    fireEvent.click(screen.getByRole("button", { name: /reset view/i }));
    await waitFor(() => {
      const tilt = Number.parseFloat(plane?.style.getPropertyValue("--tilt-y") ?? "NaN");
      expect(Math.abs(tilt)).toBeLessThan(0.5);
    });
  });
});
