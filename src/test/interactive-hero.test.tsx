import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { InteractiveHeroShowcase } from "@/components/interactive-hero-showcase";

class DeferredIntersectionObserver {
  observe() {}
  disconnect() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
}

class ImmediateIntersectionObserver {
  private callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
  }

  observe(target: Element) {
    this.callback(
      [{ target, isIntersecting: true } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    );
  }

  disconnect() {}
}

afterEach(() => vi.unstubAllGlobals());

describe("interactive hero showcase", () => {
  it("defers the GLB until near the viewport and exposes keyboard and drag guidance", () => {
    vi.stubGlobal("IntersectionObserver", DeferredIntersectionObserver);
    render(<InteractiveHeroShowcase />);

    const trophy = screen.getByRole("img", { name: /interactive three-dimensional sra trophy/i });
    expect(trophy).toHaveAttribute("tabindex", "0");
    expect(screen.getByText(/drag or use arrow keys to inspect/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /reset view/i })).toBeInTheDocument();
  });

  it("falls back to the static hero image when WebGL is unavailable", async () => {
    vi.stubGlobal("IntersectionObserver", ImmediateIntersectionObserver);
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    render(<InteractiveHeroShowcase />);

    await waitFor(() =>
      expect(
        screen.getByRole("img", { name: /selection of sra trophy and award designs/i }),
      ).toBeInTheDocument(),
    );
  });
});
