import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import LandingPage from "@/landing-page";
import { LegalPage } from "@/components/legal-page";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {window.location.pathname === "/privacy-policy" ||
        window.location.pathname === "/cookie-policy" ||
        window.location.pathname === "/terms-and-conditions" ? (
          <LegalPage path={window.location.pathname} />
        ) : (
          <LandingPage />
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
