/**
 * The old catalogue page implementations are intentionally preserved for
 * future reactivation but excluded from the public SPA and static analysis.
 * UI primitives are reusable library exports; treat them as entry points so
 * Knip can still inspect their dependencies instead of reporting them dead.
 */
export default {
  entry: [
    "src/test/**/*.{test,spec}.{ts,tsx}",
    "src/components/ui/**/*.tsx",
    "src/components/page-hero.tsx",
    "src/config/site.ts",
  ],
  project: ["src/**/*.{ts,tsx}"],
  ignore: ["src/legacy/catalogue/**"],
  // Both packages are imported directly from CSS and cannot be traced by Knip's JS graph.
  ignoreDependencies: ["tailwindcss", "tw-animate-css"],
};
