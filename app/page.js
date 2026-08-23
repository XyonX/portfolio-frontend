import { headers } from "next/headers";
import { Suspense } from "react";
import Hero from "../components/new/Hero";
import { SkillsSection } from "../components/new/SkillSection";
import { FeaturedProjects } from "../components/new/FeaturedProjects";
import { FeaturedBlogs } from "../components/new/FeaturesBlogs";
import { ContactSection } from "../components/new/contact-section";
import { FeaturedProjectsSkeleton } from "../components/new/skeletons/featured-projects-skeleton";
import { FeaturedBlogsSkeleton } from "../components/new/skeletons/featured-blogs-skeleton";
import WorkHome from "../components/new/WorkHome";

export default async function Page() {
  const host = (await headers()).get("host") || "";
  const isWorkSite = host.split(":")[0] === "work.joydip.dev" || host.startsWith("work.");

  if (isWorkSite) return <WorkHome />;

  return (
    <div className="space-y-24">
      <Hero />
      <Suspense fallback={<FeaturedProjectsSkeleton />}><FeaturedProjects /></Suspense>
      <Suspense fallback={<FeaturedBlogsSkeleton />}><FeaturedBlogs /></Suspense>
      <SkillsSection />
      <ContactSection />
    </div>
  );
}
