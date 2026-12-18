import { createRoot } from "react-dom/client";
import { CatalogSection } from "@/components/landing/catalog-section";
import { DownloadsSection } from "@/components/landing/downloads-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HeroSection } from "@/components/landing/hero-section";
import { LicenseSection } from "@/components/landing/license-section";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { useLandingNavigation } from "@/hooks/use-landing-navigation";
import { componentCatalog, effectCatalog } from "@/lib/catalog";
import "./index.css";

function App() {
  const { siteHeaderRef, featureHeaderRef, activeSiteSectionId, activeFeatureId, isFeatureHeaderStuck } =
    useLandingNavigation();

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader siteHeaderRef={siteHeaderRef} activeSiteSectionId={activeSiteSectionId} />
      <main id="main">
        <HeroSection />
        <FeaturesSection
          featureHeaderRef={featureHeaderRef}
          activeFeatureId={activeFeatureId}
          isFeatureHeaderStuck={isFeatureHeaderStuck}
        />
        <CatalogSection kind="effects" title="Effects" groups={effectCatalog} />
        <CatalogSection kind="components" title="Components" groups={componentCatalog} />
        <div className="shell section-spacing grid gap-8 md:grid-cols-2">
          <LicenseSection />
          <DownloadsSection />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

const root = document.getElementById("root");
if (!root) {
  throw new Error("Missing sounddesk root element");
}

createRoot(root).render(<App />);
