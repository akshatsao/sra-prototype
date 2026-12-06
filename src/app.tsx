import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import LandingPage from "@/landing-page";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <LandingPage />
      </main>
      <SiteFooter />
    </div>
  );
}
