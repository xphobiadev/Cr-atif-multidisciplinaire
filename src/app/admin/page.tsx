import { prisma } from "@/lib/prisma";
import AdminDashboard from "./AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [categories, projects, messages, testimonials, services, stats, pages, navigation, skills, caseStudies, galleryItems, djGenres, djEquipment, djPackages] = await Promise.all([
    prisma.category.findMany({ orderBy: { order: "asc" } }),
    prisma.project.findMany({ orderBy: { order: "asc" } }),
    prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.testimonial.findMany({ orderBy: { order: "asc" } }),
    prisma.service.findMany({ orderBy: { order: "asc" } }),
    prisma.statistic.findMany({ orderBy: { order: "asc" } }),
    prisma.page.findMany({ orderBy: { order: "asc" } }),
    prisma.navigationItem.findMany({ orderBy: { order: "asc" } }),
    prisma.skill.findMany({ orderBy: { order: "asc" } }),
    prisma.caseStudy.findMany({ orderBy: { order: "asc" } }),
    prisma.galleryItem.findMany({ orderBy: { order: "asc" } }),
    prisma.dJGenre.findMany({ orderBy: { order: "asc" } }),
    prisma.dJEquipment.findMany({ orderBy: { order: "asc" } }),
    prisma.dJPackage.findMany({ orderBy: { order: "asc" } }),
  ]);

  const settingsRaw = await prisma.siteSetting.findMany();
  const siteSettings: Record<string, string> = {};
  settingsRaw.forEach(s => { siteSettings[s.key] = s.value; });

  return (
    <AdminDashboard
      categoriesData={categories}
      projectsData={projects}
      messagesData={messages}
      testimonialsData={testimonials}
      servicesData={services}
      statsData={stats}
      pagesData={pages}
      navigationData={navigation}
      skillsData={skills}
      caseStudiesData={caseStudies}
      galleryData={galleryItems}
      djGenresData={djGenres}
      djEquipmentData={djEquipment}
      djPackagesData={djPackages}
      siteSettings={siteSettings}
    />
  );
}

