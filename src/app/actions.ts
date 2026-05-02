"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// Helper function to force revalidation
async function forceRevalidate() {
  revalidatePath("/");
  revalidatePath("/admin");
}

// ============ PROJECT CRUD ============
export async function addProject(formData: FormData) {
  const title = formData.get("title") as string;
  const subtitle = formData.get("subtitle") as string;
  const category = formData.get("category") as string;
  const tagsStr = formData.get("tags") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const description = formData.get("description") as string;
  const color = formData.get("color") as string || "cyan";
  const featured = formData.get("featured") === "true";
  const order = parseInt(formData.get("order") as string) || 0;

  if (!title || !subtitle || !category || !imageUrl) {
    throw new Error("Missing required fields");
  }

  await prisma.project.create({
    data: { title, subtitle, category, tags: tagsStr, image: imageUrl, description, color, featured, order },
  });

  await forceRevalidate();
}

export async function updateProject(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const subtitle = formData.get("subtitle") as string;
  const category = formData.get("category") as string;
  const tagsStr = formData.get("tags") as string;
  const imageUrl = formData.get("imageUrl") as string;
  const description = formData.get("description") as string;
  const color = formData.get("color") as string || "cyan";
  const featured = formData.get("featured") === "true";
  const order = parseInt(formData.get("order") as string) || 0;

  await prisma.project.update({
    where: { id },
    data: { title, subtitle, category, tags: tagsStr, image: imageUrl, description, color, featured, order },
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
  name: string; role: string; company?: string; content: string; avatar?: string; rating?: number;
}) {
  const count = await prisma.testimonial.count();
  await prisma.testimonial.create({
    data: { name: data.name, role: data.role, company: data.company, content: data.content, avatar: data.avatar, rating: data.rating || 5, order: count },
  });
  await forceRevalidate();
}

export async function updateTestimonial(id: string, data: {
  name: string; role: string; company?: string; content: string; avatar?: string; rating?: number; active?: boolean;
}) {
  await prisma.testimonial.update({ where: { id }, data });
  await forceRevalidate();
}

export async function toggleTestimonialActive(id: string) {
  const testimonial = await prisma.testimonial.findUnique({ where: { id } });
  if (testimonial) {
    await prisma.testimonial.update({ where: { id }, data: { active: !testimonial.active } });
  }
  await forceRevalidate();
}

export async function deleteTestimonial(id: string) {
  await prisma.testimonial.delete({ where: { id } });
  await forceRevalidate();
}

// ============ SERVICE CRUD ============
export async function addService(data: {
  title: string; description: string; icon: string; price?: string; features?: string; color?: string; number?: string; featured?: boolean;
}) {
  const count = await prisma.service.count();
  await prisma.service.create({
    data: {
      title: data.title, description: data.description, icon: data.icon,
      price: data.price, features: data.features, color: data.color || "cyan",
      number: data.number, featured: data.featured || false, order: count,
    },
  });
  await forceRevalidate();
}

export async function updateService(id: string, data: {
  title: string; description: string; icon: string; price?: string; features?: string;
  color?: string; number?: string; featured?: boolean; active?: boolean;
}) {
  await prisma.service.update({ where: { id }, data });
  await forceRevalidate();
}

export async function toggleServiceActive(id: string) {
  const service = await prisma.service.findUnique({ where: { id } });
  if (service) {
    await prisma.service.update({ where: { id }, data: { active: !service.active } });
  }
  await forceRevalidate();
}

export async function deleteService(id: string) {
  await prisma.service.delete({ where: { id } });
  await forceRevalidate();
}

// ============ STATISTIC CRUD ============
export async function addStat(data: { label: string; value: string; suffix?: string; icon?: string; }) {
  const count = await prisma.statistic.count();
  await prisma.statistic.create({
    data: { label: data.label, value: data.value, suffix: data.suffix, icon: data.icon, order: count },
  });
  await forceRevalidate();
}

export async function updateStat(id: string, data: { label: string; value: string; suffix?: string; icon?: string; active?: boolean; }) {
  await prisma.statistic.update({ where: { id }, data });
  await forceRevalidate();
}

export async function toggleStatActive(id: string) {
  const stat = await prisma.statistic.findUnique({ where: { id } });
  if (stat) {
    await prisma.statistic.update({ where: { id }, data: { active: !stat.active } });
  }
  await forceRevalidate();
}

export async function deleteStat(id: string) {
  await prisma.statistic.delete({ where: { id } });
  await forceRevalidate();
}

// ============ PAGE CRUD ============
export async function addPage(data: { title: string; slug: string; content?: string; metaDescription?: string; status?: string; }) {
  const count = await prisma.page.count();
  await prisma.page.create({
    data: {
      title: data.title, slug: data.slug || data.title.toLowerCase().replace(/\s+/g, "-"),
      content: data.content, metaDescription: data.metaDescription, status: data.status || "draft", order: count,
    },
  });
  await forceRevalidate();
}

export async function updatePage(id: string, data: { title?: string; slug?: string; content?: string; metaDescription?: string; status?: string; }) {
  await prisma.page.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deletePage(id: string) {
  await prisma.page.delete({ where: { id } });
  await forceRevalidate();
}

// ============ NAVIGATION CRUD ============
export async function addNavigationItem(data: { label: string; url: string; icon?: string; }) {
  const count = await prisma.navigationItem.count();
  await prisma.navigationItem.create({
    data: { label: data.label, url: data.url, icon: data.icon, order: count },
  });
  await forceRevalidate();
}

export async function updateNavigationItem(id: string, data: { label?: string; url?: string; icon?: string; active?: boolean; }) {
  await prisma.navigationItem.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteNavigationItem(id: string) {
  await prisma.navigationItem.delete({ where: { id } });
  await forceRevalidate();
}

// ============ SKILL CRUD ============
export async function addSkill(data: { name: string; level: number; }) {
  const count = await prisma.skill.count();
  await prisma.skill.create({
    data: { name: data.name, level: data.level, order: count },
  });
  await forceRevalidate();
}

export async function updateSkill(id: string, data: { name: string; level: number; active?: boolean; }) {
  await prisma.skill.update({ where: { id }, data });
  await forceRevalidate();
}

export async function toggleSkillActive(id: string) {
  const skill = await prisma.skill.findUnique({ where: { id } });
  if (skill) {
    await prisma.skill.update({ where: { id }, data: { active: !skill.active } });
  }
  await forceRevalidate();
}

export async function deleteSkill(id: string) {
  await prisma.skill.delete({ where: { id } });
  await forceRevalidate();
}

// ============ CASE STUDY CRUD ============
export async function addCaseStudy(data: {
  title: string; category: string; tags: string; image: string; color?: string; problem: string; solution: string; result: string;
}) {
  const count = await prisma.caseStudy.count();
  await prisma.caseStudy.create({
    data: { ...data, color: data.color || "cyan", order: count },
  });
  await forceRevalidate();
}

export async function updateCaseStudy(id: string, data: {
  title?: string; category?: string; tags?: string; image?: string; color?: string; problem?: string; solution?: string; result?: string; active?: boolean;
}) {
  await prisma.caseStudy.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteCaseStudy(id: string) {
  await prisma.caseStudy.delete({ where: { id } });
  await forceRevalidate();
}

// ============ GALLERY CRUD ============
export async function addGalleryItem(data: { title: string; category: string; image: string; }) {
  const count = await prisma.galleryItem.count();
  await prisma.galleryItem.create({
    data: { ...data, order: count },
  });
  await forceRevalidate();
}

export async function updateGalleryItem(id: string, data: { title?: string; category?: string; image?: string; active?: boolean; }) {
  await prisma.galleryItem.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteGalleryItem(id: string) {
  await prisma.galleryItem.delete({ where: { id } });
  await forceRevalidate();
}

// ============ DJ GENRE CRUD ============
export async function addDJGenre(data: { name: string; icon: string; color?: string; }) {
  const count = await prisma.dJGenre.count();
  await prisma.dJGenre.create({
    data: { name: data.name, icon: data.icon, color: data.color || "cyan", order: count },
  });
  await forceRevalidate();
}

export async function updateDJGenre(id: string, data: { name?: string; icon?: string; color?: string; active?: boolean; }) {
  await prisma.dJGenre.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteDJGenre(id: string) {
  await prisma.dJGenre.delete({ where: { id } });
  await forceRevalidate();
}

// ============ DJ EQUIPMENT CRUD ============
export async function addDJEquipment(data: { name: string; icon: string; }) {
  const count = await prisma.dJEquipment.count();
  await prisma.dJEquipment.create({
    data: { name: data.name, icon: data.icon, order: count },
  });
  await forceRevalidate();
}

export async function updateDJEquipment(id: string, data: { name?: string; icon?: string; active?: boolean; }) {
  await prisma.dJEquipment.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteDJEquipment(id: string) {
  await prisma.dJEquipment.delete({ where: { id } });
  await forceRevalidate();
}

// ============ DJ PACKAGE CRUD ============
export async function addDJPackage(data: { name: string; duration: string; includes: string; price: string; }) {
  const count = await prisma.dJPackage.count();
  await prisma.dJPackage.create({
    data: { ...data, order: count },
  });
  await forceRevalidate();
}

export async function updateDJPackage(id: string, data: { name?: string; duration?: string; includes?: string; price?: string; active?: boolean; }) {
  await prisma.dJPackage.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteDJPackage(id: string) {
  await prisma.dJPackage.delete({ where: { id } });
  await forceRevalidate();
}

// ============ CATEGORY CRUD ============
export async function addCategory(data: { name: string; color?: string; }) {
  const count = await prisma.category.count();
  await prisma.category.create({
    data: { name: data.name, color: data.color || "cyan", order: count },
  });
  await forceRevalidate();
}

export async function updateCategory(id: string, data: { name?: string; color?: string; }) {
  await prisma.category.update({ where: { id }, data });
  await forceRevalidate();
}

export async function deleteCategory(id: string) {
  await prisma.category.delete({ where: { id } });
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
  settings.forEach(s => { map[s.key] = s.value; });
  return map;
}

// ============ CONTACT MESSAGE (from frontend) ============
export async function submitContactMessage(data: { name: string; email: string; subject?: string; message: string; }) {
  await prisma.contactMessage.create({ data });
  await forceRevalidate();
}

import { createClient } from "@supabase/supabase-js";

// ============ IMAGE UPLOAD (PRESIGNED URL GENERATOR) ============
// Bypasses Vercel's 4.5MB limit by authorizing the Browser to upload directly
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

  // Generate a presigned URL that the frontend can use to securely PUT the file
  const { data, error } = await supabase.storage
    .from("portfolio")
    .createSignedUploadUrl(secureFilename);

  if (error || !data) {
    console.error("Presigned URL Error:", error);
    throw new Error("Erreur de génération du token d'upload.");
  }

  // Get the future public URL of the file
  const { data: publicData } = supabase.storage.from("portfolio").getPublicUrl(secureFilename);

  return {
    path: secureFilename,
    token: data.token,
    publicUrl: publicData.publicUrl
  };
}