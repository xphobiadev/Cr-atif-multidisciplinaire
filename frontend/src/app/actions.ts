"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import {
  createProjectSchema,
  contactMessageSchema,
  createCategorySchema,
  createServiceSchema,
  generateSlug,
} from "@/lib/validations";
import { createClient } from "@supabase/supabase-js";

// Helper function to force revalidation
async function forceRevalidate() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/gallery");
}

// ============ PROJECT CRUD ============
export async function addProject(formData: FormData) {
  const title = formData.get("title") as string;
  const subtitle = formData.get("subtitle") as string;
  const categoryId = (formData.get("categoryId") as string) || null;
  const tagsStr = formData.get("tags") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const description = formData.get("description") as string;
  const problem = formData.get("problem") as string;
  const solution = formData.get("solution") as string;
  const result = formData.get("result") as string;
  const tools = formData.get("tools") as string;
  const color = (formData.get("color") as string) || "cyan";
  const featured = formData.get("featured") === "true";
  const is_featured = formData.get("is_featured") === "true";
  const status = (formData.get("status") as string) || "published";
  const order = parseInt(formData.get("order") as string) || 0;
  const galleryUrlsStr = formData.get("galleryUrls") as string;
  const galleryUrls: string[] = galleryUrlsStr ? JSON.parse(galleryUrlsStr) : [];
  const slug = generateSlug(title);

  const validated = createProjectSchema.parse({
    title,
    subtitle,
    slug,
    categoryId,
    image: imageUrl,
    tags: tagsStr,
    tools,
    description,
    problem,
    solution,
    result,
    status,
    color,
    featured,
    is_featured,
    order,
  });

  await prisma.project.create({
    data: {
      ...validated,
      slug,
      image: validated.image,
      ...(validated.categoryId
        ? { category: { connect: { id: validated.categoryId } } }
        : {}),
      categoryId: undefined, // use connect instead
      images: {
        create: galleryUrls.map((url, i) => ({ url, order: i }))
      }
    },
  });

  await forceRevalidate();
}

export async function updateProject(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const subtitle = formData.get("subtitle") as string;
  const categoryId = (formData.get("categoryId") as string) || null;
  const tagsStr = formData.get("tags") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const description = formData.get("description") as string;
  const problem = formData.get("problem") as string;
  const solution = formData.get("solution") as string;
  const result = formData.get("result") as string;
  const tools = formData.get("tools") as string;
  const color = (formData.get("color") as string) || "cyan";
  const featured = formData.get("featured") === "true";
  const is_featured = formData.get("is_featured") === "true";
  const status = (formData.get("status") as string) || "published";
  const order = parseInt(formData.get("order") as string) || 0;

  const galleryUrlsStr = formData.get("galleryUrls") as string;
  const galleryUrls: string[] = galleryUrlsStr ? JSON.parse(galleryUrlsStr) : [];

  await prisma.project.update({
    where: { id },
    data: {
      title,
      subtitle,
      slug: generateSlug(title),
      tags: tagsStr,
      image: imageUrl,
      description,
      problem,
      solution,
      result,
      tools,
      color,
      featured,
      is_featured,
      status,
      order,
      ...(categoryId
        ? { category: { connect: { id: categoryId } } }
        : { category: { disconnect: true } }),
      images: {
        deleteMany: {},
        create: galleryUrls.map((url, i) => ({ url, order: i }))
      }
    },
  });

  await forceRevalidate();
}

export async function deleteProject(id: string) {
  await prisma.project.delete({ where: { id } });
  await forceRevalidate();
}

// ============ MESSAGE CRUD ============
export async function toggleMessageRead(id: string) {
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (message) {
    await prisma.contactMessage.update({
      where: { id },
      data: { read: !message.read },
    });
  }
  await forceRevalidate();
}

export async function deleteMessage(id: string) {
  await prisma.contactMessage.delete({ where: { id } });
  await forceRevalidate();
}

// ============ TESTIMONIAL CRUD ============
export async function addTestimonial(data: {
  name: string;
  role: string;
  company?: string;
  content: string;
  avatar?: string;
  rating?: number;
}) {
  const count = await prisma.testimonial.count();
  await prisma.testimonial.create({
    data: {
      name: data.name,
      role: data.role,
      company: data.company,
      content: data.content,
      avatar: data.avatar,
      rating: data.rating || 5,
      order: count,
    },
  });
  await forceRevalidate();
}

export async function updateTestimonial(
  id: string,
  data: {
    name: string;
    role: string;
    company?: string;
    content: string;
    avatar?: string;
    rating?: number;
    active?: boolean;
  }
) {
  await prisma.testimonial.update({ where: { id }, data });
  await forceRevalidate();
}

export async function toggleTestimonialActive(id: string) {
  const testimonial = await prisma.testimonial.findUnique({ where: { id } });
  if (testimonial) {
    await prisma.testimonial.update({
      where: { id },
      data: { active: !testimonial.active },
    });
  }
  await forceRevalidate();
}

export async function deleteTestimonial(id: string) {
  await prisma.testimonial.delete({ where: { id } });
  await forceRevalidate();
}

// ============ SERVICE CRUD ============
export async function addService(data: {
  title: string;
  description: string;
  icon: string;
  price?: string;
  features?: string;
  color?: string;
  number?: string;
  featured?: boolean;
}) {
  const validated = createServiceSchema.parse(data);
  const count = await prisma.service.count();
  await prisma.service.create({
    data: { ...validated, order: count },
  });
  await forceRevalidate();
}

export async function updateService(
  id: string,
  data: {
    title: string;
    description: string;
    icon: string;
    price?: string;
    features?: string;
    color?: string;
    number?: string;
    featured?: boolean;
    active?: boolean;
  }
) {
  await prisma.service.update({ where: { id }, data });
  await forceRevalidate();
}

export async function toggleServiceActive(id: string) {
  const service = await prisma.service.findUnique({ where: { id } });
  if (service) {
    await prisma.service.update({
      where: { id },
      data: { active: !service.active },
    });
  }
  await forceRevalidate();
}

export async function deleteService(id: string) {
  await prisma.service.delete({ where: { id } });
  await forceRevalidate();
}

// ============ STATISTIC CRUD ============
export async function addStat(data: {
  label: string;
  value: string;
  suffix?: string;
  icon?: string;
}) {
  const count = await prisma.statistic.count();
  await prisma.statistic.create({
    data: {
      label: data.label,
      value: data.value,
      suffix: data.suffix,
      icon: data.icon,
      order: count,
    },
  });
  await forceRevalidate();
}

export async function updateStat(
  id: string,
  data: {
    label: string;
    value: string;
    suffix?: string;
    icon?: string;
    active?: boolean;
  }
) {
  await prisma.statistic.update({ where: { id }, data });
  await forceRevalidate();
}

export async function toggleStatActive(id: string) {
  const stat = await prisma.statistic.findUnique({ where: { id } });
  if (stat) {
    await prisma.statistic.update({
      where: { id },
      data: { active: !stat.active },
    });
  }
  await forceRevalidate();
}

export async function deleteStat(id: string) {
  await prisma.statistic.delete({ where: { id } });
  await forceRevalidate();
}

// ============ PAGE CRUD ============
export async function addPage(data: {
  title: string;
  slug: string;
  content?: string;
  metaDescription?: string;
  status?: string;
}) {
  const count = await prisma.page.count();
  await prisma.page.create({
    data: {
      title: data.title,
      slug: data.slug || generateSlug(data.title),
      content: data.content,
      metaDescription: data.metaDescription,
      status: data.status || "draft",
      order: count,
    },
  });
  await forceRevalidate();
}

export async function updatePage(
  id: string,
  data: {
    title?: string;
    slug?: string;
    content?: string;
    metaDescription?: string;
    status?: string;
  }
) {
  await prisma.page.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deletePage(id: string) {
  await prisma.page.delete({ where: { id } });
  await forceRevalidate();
}

// ============ NAVIGATION CRUD ============
export async function addNavigationItem(data: {
  label: string;
  url: string;
  icon?: string;
}) {
  const count = await prisma.navigationItem.count();
  await prisma.navigationItem.create({
    data: { label: data.label, url: data.url, icon: data.icon, order: count },
  });
  await forceRevalidate();
}

export async function updateNavigationItem(
  id: string,
  data: { label?: string; url?: string; icon?: string; active?: boolean }
) {
  await prisma.navigationItem.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteNavigationItem(id: string) {
  await prisma.navigationItem.delete({ where: { id } });
  await forceRevalidate();
}

// ============ SKILL CRUD ============
export async function addSkill(data: { name: string; level: number }) {
  const count = await prisma.skill.count();
  await prisma.skill.create({
    data: { name: data.name, level: data.level, order: count },
  });
  await forceRevalidate();
}

export async function updateSkill(
  id: string,
  data: { name: string; level: number; active?: boolean }
) {
  await prisma.skill.update({ where: { id }, data });
  await forceRevalidate();
}

export async function toggleSkillActive(id: string) {
  const skill = await prisma.skill.findUnique({ where: { id } });
  if (skill) {
    await prisma.skill.update({
      where: { id },
      data: { active: !skill.active },
    });
  }
  await forceRevalidate();
}

export async function deleteSkill(id: string) {
  await prisma.skill.delete({ where: { id } });
  await forceRevalidate();
}

// ============ CASE STUDY CRUD ============
export async function addCaseStudy(data: {
  title: string;
  category: string;
  tags: string;
  image: string;
  color?: string;
  problem: string;
  solution: string;
  result: string;
}) {
  const count = await prisma.caseStudy.count();
  await prisma.caseStudy.create({
    data: { ...data, color: data.color || "cyan", order: count },
  });
  await forceRevalidate();
}

export async function updateCaseStudy(
  id: string,
  data: {
    title?: string;
    category?: string;
    tags?: string;
    image?: string;
    color?: string;
    problem?: string;
    solution?: string;
    result?: string;
    active?: boolean;
  }
) {
  await prisma.caseStudy.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteCaseStudy(id: string) {
  await prisma.caseStudy.delete({ where: { id } });
  await forceRevalidate();
}

// ============ GALLERY CRUD ============
export async function addGalleryItem(data: {
  title: string;
  category: string;
  image: string;
}) {
  const count = await prisma.galleryItem.count();
  await prisma.galleryItem.create({
    data: { ...data, order: count },
  });
  await forceRevalidate();
}

export async function updateGalleryItem(
  id: string,
  data: { title?: string; category?: string; image?: string; active?: boolean }
) {
  await prisma.galleryItem.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteGalleryItem(id: string) {
  await prisma.galleryItem.delete({ where: { id } });
  await forceRevalidate();
}

// ============ DJ GENRE CRUD ============
export async function addDJGenre(data: {
  name: string;
  icon: string;
  color?: string;
}) {
  const count = await prisma.dJGenre.count();
  await prisma.dJGenre.create({
    data: {
      name: data.name,
      icon: data.icon,
      color: data.color || "cyan",
      order: count,
    },
  });
  await forceRevalidate();
}

export async function updateDJGenre(
  id: string,
  data: { name?: string; icon?: string; color?: string; active?: boolean }
) {
  await prisma.dJGenre.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteDJGenre(id: string) {
  await prisma.dJGenre.delete({ where: { id } });
  await forceRevalidate();
}

// ============ DJ EQUIPMENT CRUD ============
export async function addDJEquipment(data: { name: string; icon: string }) {
  const count = await prisma.dJEquipment.count();
  await prisma.dJEquipment.create({
    data: { name: data.name, icon: data.icon, order: count },
  });
  await forceRevalidate();
}

export async function updateDJEquipment(
  id: string,
  data: { name?: string; icon?: string; active?: boolean }
) {
  await prisma.dJEquipment.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteDJEquipment(id: string) {
  await prisma.dJEquipment.delete({ where: { id } });
  await forceRevalidate();
}

// ============ DJ PACKAGE CRUD ============
export async function addDJPackage(data: {
  name: string;
  duration: string;
  includes: string;
  price: string;
}) {
  const count = await prisma.dJPackage.count();
  await prisma.dJPackage.create({
    data: { ...data, order: count },
  });
  await forceRevalidate();
}

export async function updateDJPackage(
  id: string,
  data: {
    name?: string;
    duration?: string;
    includes?: string;
    price?: string;
    active?: boolean;
  }
) {
  await prisma.dJPackage.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteDJPackage(id: string) {
  await prisma.dJPackage.delete({ where: { id } });
  await forceRevalidate();
}

// ============ CATEGORY CRUD ============
export async function addCategory(data: { name: string; color?: string }) {
  const validated = createCategorySchema.parse(data);
  const count = await prisma.category.count();
  await prisma.category.create({
    data: { name: validated.name, color: validated.color, order: count },
  });
  await forceRevalidate();
}

export async function updateCategory(
  id: string,
  data: { name?: string; color?: string }
) {
  await prisma.category.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteCategory(id: string) {
  await prisma.category.delete({ where: { id } });
  await forceRevalidate();
}

// ============ BLOG CRUD ============
export async function addBlogPost(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const excerpt = formData.get("excerpt") as string;
  const image = formData.get("image") as string;
  const status = (formData.get("status") as string) || "draft";
  const slug = generateSlug(title);

  await prisma.blogPost.create({
    data: {
      title,
      slug,
      content,
      excerpt,
      image,
      status,
      publishedAt: status === "published" ? new Date() : null,
    },
  });
  await forceRevalidate();
}

export async function updateBlogPost(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const excerpt = formData.get("excerpt") as string;
  const image = formData.get("image") as string;
  const status = (formData.get("status") as string) || "draft";

  await prisma.blogPost.update({
    where: { id },
    data: {
      title,
      slug: generateSlug(title),
      content,
      excerpt,
      image,
      status,
      publishedAt: status === "published" ? new Date() : null,
    },
  });
  await forceRevalidate();
}

export async function deleteBlogPost(id: string) {
  await prisma.blogPost.delete({ where: { id } });
  await forceRevalidate();
}

// ============ SITE SETTINGS CRUD ============
export async function updateSiteSetting(key: string, value: string) {
  await prisma.siteSetting.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
  await forceRevalidate();
}

export async function getSiteSettings() {
  const settings = await prisma.siteSetting.findMany();
  const map: Record<string, string> = {};
  settings.forEach((s: { key: string; value: string }) => {
    map[s.key] = s.value;
  });
  return map;
}

// ============ CONTACT MESSAGE (from frontend) ============
export async function submitContactMessage(data: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}) {
  const validated = contactMessageSchema.parse(data);
  await prisma.contactMessage.create({ data: validated });
  await forceRevalidate();
}

// ============ IMAGE UPLOAD (PRESIGNED URL GENERATOR) ============
export async function getSignedUploadUrl(fileName: string, mimeType: string) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase credentials missing.");
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  const timestamp = Date.now();
  const ext = fileName.split(".").pop();
  const secureFilename = `${timestamp}_${Math.random().toString(36).substring(7)}.${ext}`;

  const { data, error } = await supabase.storage
    .from("portfolio")
    .createSignedUploadUrl(secureFilename);

  if (error || !data) {
    console.error("Presigned URL Error:", error);
    throw new Error("Upload token generation error.");
  }

  const { data: publicData } = supabase.storage
    .from("portfolio")
    .getPublicUrl(secureFilename);

  return {
    path: secureFilename,
    token: data.token,
    publicUrl: publicData.publicUrl,
  };
}

// ============ BULK ACTIONS ============
export async function bulkDeleteProjects(ids: string[]) {
  await prisma.project.deleteMany({ where: { id: { in: ids } } });
  await forceRevalidate();
}

export async function bulkDeleteBlogPosts(ids: string[]) {
  await prisma.blogPost.deleteMany({ where: { id: { in: ids } } });
  await forceRevalidate();
}

export async function bulkUpdateProjectStatus(
  ids: string[],
  status: "draft" | "published"
) {
  await prisma.project.updateMany({
    where: { id: { in: ids } },
    data: { status },
  });
  await forceRevalidate();
}

// ============ EXPERIENCE CRUD ============
export async function addExperience(data: {
  company: string;
  role: string;
  location?: string;
  startDate: Date;
  endDate?: Date | null;
  current: boolean;
  description?: string;
}) {
  await prisma.experience.create({ data: { ...data, title: data.role } });
  await forceRevalidate();
}

export async function updateExperience(
  id: string,
  data: {
    company?: string;
    role?: string;
    location?: string;
    startDate?: Date;
    endDate?: Date | null;
    current?: boolean;
    description?: string;
  }
) {
  const updateData = { ...data, ...(data.role ? { title: data.role } : {}) };
  await prisma.experience.update({ where: { id }, data: updateData });
  await forceRevalidate();
}

export async function deleteExperience(id: string) {
  await prisma.experience.delete({ where: { id } });
  await forceRevalidate();
}

// ============ MEDIA LIBRARY CRUD ============
export async function addMedia(data: {
  filename: string;
  url: string;
  mimeType?: string;
}) {
  await prisma.media.create({
    data: {
      filename: data.filename,
      url: data.url,
      mimeType: data.mimeType || "image",
    },
  });
  await forceRevalidate();
}

export async function deleteMedia(id: string) {
  await prisma.media.delete({ where: { id } });
  await forceRevalidate();
}