import { prisma } from "@/lib/prisma";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PolymathGrid from "@/components/PolymathGrid";
import Portfolio from "@/components/Portfolio";
import CaseStudies from "@/components/CaseStudies";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import DJSection from "@/components/DJSection";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

export default async function Home() {
  const settingsRaw = await prisma.siteSetting.findMany();
  const s: Record<string, string> = {};
  settingsRaw.forEach((st: { key: string; value: string }) => { s[st.key] = st.value; });

  const [projects, services, testimonials, stats, caseStudies, galleryItems, djGenres, djEquipment, djPackages] = await Promise.all([
    prisma.project.findMany({ orderBy: { order: "asc" }, include: { category: true } }).then((res: any[]) => res.map((p: any) => ({ ...p, category: p.category?.name || "uncategorized" }))),
    prisma.service.findMany({ where: { active: true }, orderBy: { order: "asc" } }),
    prisma.testimonial.findMany({ where: { active: true }, orderBy: { order: "asc" } }),
    prisma.statistic.findMany({ where: { active: true }, orderBy: { order: "asc" } }),
    prisma.caseStudy.findMany({ where: { active: true }, orderBy: { order: "asc" } }),
    prisma.galleryItem.findMany({ where: { active: true }, orderBy: { order: "asc" } }),
    prisma.dJGenre.findMany({ where: { active: true }, orderBy: { order: "asc" } }),
    prisma.dJEquipment.findMany({ where: { active: true }, orderBy: { order: "asc" } }),
    prisma.dJPackage.findMany({ where: { active: true }, orderBy: { order: "asc" } }),
  ]);

  return (
    <>
      <Navigation />
      <ScrollReveal>
        <main>
          <Hero settings={s} />
          <PolymathGrid settings={s} />
          <Portfolio projects={projects} />
          {caseStudies.length > 0 && <CaseStudies projects={caseStudies} />}
          <Services services={services} />
          {stats.length > 0 && <Stats stats={stats} />}
          <About settings={s} />
          {galleryItems.length > 0 && <Gallery items={galleryItems} />}
          {(djGenres.length > 0 || djEquipment.length > 0 || djPackages.length > 0) && (
            <DJSection genres={djGenres} equipment={djEquipment} packages={djPackages} />
          )}
          <Testimonials testimonials={testimonials} />
          <Contact settings={s} />
        </main>
      </ScrollReveal>
      <Footer settings={s} />
    </>
  );
}

