import { z } from "zod";

// ============ PROJECTS ============
export const createProjectSchema = z.object({
    title: z.string().min(1, "Title is required").max(200),
    subtitle: z.string().min(1, "Subtitle is required").max(300),
    slug: z.string().optional(),
    categoryId: z.string().optional().nullable(),
    image: z.string().url("Must be a valid URL"),
    tags: z.string().default(""),
    tools: z.string().optional(),
    description: z.string().optional(),
    problem: z.string().optional(),
    solution: z.string().optional(),
    result: z.string().optional(),
    status: z.enum(["draft", "published"]).default("published"),
    color: z.string().default("cyan"),
    is_featured: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().int().default(0),
});

export const updateProjectSchema = createProjectSchema.partial();

// ============ BLOG ============
export const createBlogPostSchema = z.object({
    title: z.string().min(1, "Title is required").max(300),
    slug: z.string().min(1, "Slug is required"),
    content: z.string().min(1, "Content is required"),
    excerpt: z.string().optional(),
    image: z.string().url().optional().nullable(),
    status: z.enum(["draft", "published"]).default("draft"),
});

export const updateBlogPostSchema = createBlogPostSchema.partial();

// ============ CATEGORIES ============
export const createCategorySchema = z.object({
    name: z.string().min(1, "Name is required").max(100),
    color: z.string().default("cyan"),
    order: z.number().int().default(0),
});

export const updateCategorySchema = createCategorySchema.partial();

// ============ CONTACT ============
export const contactMessageSchema = z.object({
    name: z.string().min(1, "Name is required").max(100),
    email: z.string().email("Invalid email address"),
    subject: z.string().max(200).optional(),
    message: z.string().min(1, "Message is required").max(5000),
});

// ============ SERVICES ============
export const createServiceSchema = z.object({
    title: z.string().min(1).max(200),
    description: z.string().min(1),
    icon: z.string().min(1),
    price: z.string().optional(),
    features: z.string().optional(),
    color: z.string().default("cyan"),
    number: z.string().optional(),
    featured: z.boolean().default(false),
});

export const updateServiceSchema = createServiceSchema.partial();

// ============ EXPERIENCE ============
export const createExperienceSchema = z.object({
    title: z.string().min(1).max(200),
    company: z.string().min(1).max(200),
    startDate: z.string().or(z.date()),
    endDate: z.string().or(z.date()).optional().nullable(),
    current: z.boolean().default(false),
    description: z.string().optional(),
    order: z.number().int().default(0),
});

export const updateExperienceSchema = createExperienceSchema.partial();

// ============ MEDIA ============
export const createMediaSchema = z.object({
    filename: z.string().min(1),
    url: z.string().url(),
    mimeType: z.string().optional(),
    size: z.number().int().optional(),
});

// ============ TRANSLATIONS ============
export const translationSchema = z.object({
    key: z.string().min(1),
    lang: z.string().min(2).max(5),
    value: z.string().min(1),
});

// ============ HELPERS ============
export function generateSlug(title: string): string {
    return title
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim();
}
