/**
 * app/page.tsx — Main page shell (Milestone 1)
 *
 * This file is intentionally minimal. Sections are added one milestone at a time.
 * Do NOT add section components here until the corresponding milestone is approved.
 *
 * Milestone 3: Nav
 * Milestone 4: Hero
 * Milestone 5: Services
 * Milestone 6: FeaturedFacility
 * Milestone 7: Gallery
 * Milestone 8: Events
 * Milestone 9: Trust, Contact, Footer
 */

import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { FeaturedFacility } from "@/components/FeaturedFacility";
import { TrustMarkers } from "@/components/TrustMarkers";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Real Hero Section for Milestone 4 */}
      <Hero />

      {/* Milestone 5: Services Section */}
      <Services />

      {/* Milestone 6: Featured Facility Section */}
      <FeaturedFacility />

      {/* Milestone 8: Trust Markers Section */}
      <TrustMarkers />

      {/* Milestone 9: Contact Section & Footer */}
      <Contact />
      <Footer />
    </>
  );
}

