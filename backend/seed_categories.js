const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const categories = [
    { id: 1, name: "Visual Design", slug: "visual-design" },
    { id: 2, name: "Photography", slug: "photography" },
    { id: 3, name: "Digital Engineering", slug: "digital-engineering" },
    { id: 4, name: "Media Production", slug: "media-production" },
    { id: 5, name: "Event Experience", slug: "event-experience" },
    { id: 6, name: "Audio Engineering", slug: "audio-engineering" },
    { id: 7, name: "Cyber Systems", slug: "cyber-systems" },
    { id: 8, name: "Creative Strategy", slug: "creative-strategy" },
    { id: 9, name: "Innovation Lab", slug: "innovation-lab" }
];

const subcategories = [
    /* VISUAL DESIGN */
    { name: "Branding", slug: "branding", category_id: 1 },
    { name: "Visual Identity", slug: "visual-identity", category_id: 1 },
    { name: "UI/UX Design", slug: "ui-ux-design", category_id: 1 },
    { name: "Packaging Design", slug: "packaging-design", category_id: 1 },
    { name: "Typography", slug: "typography", category_id: 1 },
    { name: "Illustration", slug: "illustration", category_id: 1 },

    /* PHOTOGRAPHY */
    { name: "Portrait", slug: "portrait", category_id: 2 },
    { name: "Event Photography", "slug": "event-photography", category_id: 2 },
    { name: "Commercial", "slug": "commercial", category_id: 2 },
    { name: "Product Photography", "slug": "product-photography", category_id: 2 },
    { name: "Fashion", "slug": "fashion", category_id: 2 },
    { name: "Cinematic Shots", "slug": "cinematic-shots", category_id: 2 },

    /* DIGITAL ENGINEERING */
    { name: "Web Apps", "slug": "web-apps", category_id: 3 },
    { name: "SaaS Platforms", "slug": "saas-platforms", category_id: 3 },
    { name: "Full Stack Projects", "slug": "full-stack-projects", category_id: 3 },
    { name: "APIs", "slug": "apis", category_id: 3 },
    { name: "System Architecture", "slug": "system-architecture", category_id: 3 },

    /* MEDIA PRODUCTION */
    { name: "Video Editing", "slug": "video-editing", category_id: 4 },
    { name: "Motion Graphics", "slug": "motion-graphics", category_id: 4 },
    { name: "Cinematic Production", "slug": "cinematic-production", category_id: 4 },
    { name: "Content Creation", "slug": "content-creation", category_id: 4 },

    /* EVENT EXPERIENCE */
    { name: "Events & Production", slug: "events-production", category_id: 5 },
    { name: "Festivals", "slug": "festivals", category_id: 5 },
    { name: "Conferences", "slug": "conferences", category_id: 5 },
    { name: "Stage Design", "slug": "stage-design", category_id: 5 },
    { name: "Event Production", "slug": "event-production", category_id: 5 },

    /* AUDIO ENGINEERING */
    { name: "Sound Design", "slug": "sound-design", category_id: 6 },
    { name: "Mixing & Mastering", "slug": "mixing-mastering", category_id: 6 },
    { name: "Studio Setup", "slug": "studio-setup", category_id: 6 },

    /* CYBER SYSTEMS */
    { name: "Cybersecurity", "slug": "cybersecurity", category_id: 7 },
    { name: "Network Protection", "slug": "network-protection", category_id: 7 },
    { name: "Monitoring Systems", "slug": "monitoring-systems", category_id: 7 },
    { name: "Ethical Hacking", "slug": "ethical-hacking", category_id: 7 },

    /* CREATIVE STRATEGY */
    { name: "Art Direction", "slug": "art-direction", category_id: 8 },
    { name: "Brand Strategy", "slug": "brand-strategy", category_id: 8 },
    { name: "Creative Concepts", "slug": "creative-concepts", category_id: 8 },

    /* INNOVATION LAB */
    { name: "AI Projects", "slug": "ai-projects", category_id: 9 },
    { name: "Generative Design", "slug": "generative-design", category_id: 9 },
    { name: "Creative Tech", "slug": "creative-tech", category_id: 9 },
    { name: "Experimental Work", "slug": "experimental-work", category_id: 9 }
];

async function seed() {
    console.log("Starting seed...");
    try {
        // Map of integer category_id to cuid
        const catMap = {};

        for (const cat of categories) {
            let existingCat;
            try {
                existingCat = await prisma.category.findUnique({
                    where: { name: cat.name }
                });
            } catch (e) {
                // Fallback for Prisma types outdated
            }

            let cuid;
            if (existingCat) {
                cuid = existingCat.id;
                await prisma.$executeRawUnsafe(`UPDATE "Category" SET slug = $1 WHERE id = $2`, cat.slug, cuid);
                console.log(`Updated existing category: ${cat.name}`);
            } else {
                cuid = Math.random().toString(36).substring(2, 10); // simple cuid placeholder
                await prisma.$executeRawUnsafe(`
          INSERT INTO "Category" ("id", "name", "slug", "color", "order", "createdAt")
          VALUES ($1, $2, $3, 'cyan', 0, NOW())
        `, cuid, cat.name, cat.slug);
                console.log(`Inserted category: ${cat.name}`);
            }
            catMap[cat.id] = cuid;
        }

        // Now seed subcategories
        for (const sub of subcategories) {
            // Check if exists
            const res = await prisma.$queryRawUnsafe(`SELECT * FROM "Subcategory" WHERE slug = $1`, sub.slug);
            let catCuid = catMap[sub.category_id];
            if (res.length > 0) {
                await prisma.$executeRawUnsafe(`UPDATE "Subcategory" SET "categoryId" = $1 WHERE slug = $2`, catCuid, sub.slug);
                console.log(`Updated subcategory: ${sub.name}`);
            } else {
                let subCuid = Math.random().toString(36).substring(2, 10);
                await prisma.$executeRawUnsafe(`
          INSERT INTO "Subcategory" ("id", "name", "slug", "categoryId", "createdAt")
          VALUES ($1, $2, $3, $4, NOW())
        `, subCuid, sub.name, sub.slug, catCuid);
                console.log(`Inserted subcategory: ${sub.name}`);
            }
        }
        console.log("Seed complete!");
    } catch (error) {
        console.error("Error during seed:", error);
    } finally {
        await prisma.$disconnect();
    }
}

seed();
