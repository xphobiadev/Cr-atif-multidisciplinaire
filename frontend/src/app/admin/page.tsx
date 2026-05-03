import { prisma } from "@/lib/prisma";
import AdminDashboard from "./AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [categories, projects, messages, testimonials, services, stats, pages, navigation, skills, caseStudies, galleryItems, djGenres, djEquipment, djPackages, blogPosts, experiences, mediaItems] = await Promise.all([
    // @ts-ignore : Types in the decoupled frontend are outdated, RPC handles it.
    prisma.category.findMany({ orderBy: { order: "asc" }, include: { subcategories: { orderBy: { name: "asc" } } } }),
    prisma.project.findMany({ orderBy: { order: "asc" }, include: { images: { orderBy: { order: "asc" } } } }),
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
    prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.experience.findMany({ orderBy: { startDate: "desc" } }),
    prisma.media.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  const settingsRaw = await prisma.siteSetting.findMany();
  const siteSettings: Record<string, string> = {};
  settingsRaw.forEach((s: { key: string; value: string }) => { siteSettings[s.key] = s.value; });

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
      blogData={blogPosts}
      experienceData={experiences}
      mediaData={mediaItems}
      siteSettings={siteSettings}
    />
  );
}

