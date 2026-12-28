import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/about";
import { ContactCtaSection } from "@/components/sections/contact-cta";
import { HeroSection } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects";
import { ServicesSection } from "@/components/sections/services";
import { SkillsSection } from "@/components/sections/skills";
import { JsonLd } from "@/components/json-ld";
import { getPublicRepoCount } from "@/lib/github";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profilepage`,
  url: SITE_URL,
  name: "Bhathiya Lakshan - Full Stack Software Engineer",
  mainEntity: { "@id": `${SITE_URL}/#person` },
  primaryImageOfPage: { "@id": `${SITE_URL}/#primaryimage` },
  image: { "@id": `${SITE_URL}/#primaryimage` },
  isPartOf: { "@id": `${SITE_URL}/#website` },
  inLanguage: "en",
};

export default async function Home() {
  const publicRepoCount = await getPublicRepoCount();

  return (
    <main>
      <JsonLd data={profilePage} />
      <HeroSection publicRepoCount={publicRepoCount} />
      <AboutSection />
      <ServicesSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactCtaSection />
    </main>
  );
}
