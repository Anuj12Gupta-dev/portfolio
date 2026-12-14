import { MotionProvider } from "@/components/motion-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { EducationAndAwards } from "@/components/sections/education-awards";
import { Skills } from "@/components/sections/skills";
import { GitHubContributions } from "@/components/sections/github-contributions";
import { VisitorsInsights } from "@/components/sections/visitors-insights";
import { Contact } from "@/components/sections/contact";
import { experience, featuredProjects, profile } from "@/lib/content";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <MotionProvider>
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <Marquee />
          <Experience />
          <Projects />
          <EducationAndAwards />
          <Skills />
          <GitHubContributions />
          <VisitorsInsights />
          <Contact />
        </main>
      </MotionProvider>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            jobTitle: profile.role,
            email: `mailto:${profile.email}`,
            telephone: profile.phone,
            sameAs: [profile.linkedin, profile.github],
            worksFor: {
              "@type": "Organization",
              name: experience[0].org,
              url: experience[0].orgUrl,
            },
            address: {
              "@type": "PostalAddress",
              addressLocality: "Kanpur",
              addressRegion: "Uttar Pradesh",
              addressCountry: "IN",
            },
            alumniOf: {
              "@type": "CollegeOrUniversity",
              name: "Dr. A.P.J. Abdul Kalam Technical University",
            },
            subjectOf: featuredProjects.map((project) => ({
              "@type": "SoftwareApplication",
              name: project.title,
              url: project.href,
              applicationCategory: "WebApplication",
            })),
          }),
        }}
      />
    </>
  );
}
