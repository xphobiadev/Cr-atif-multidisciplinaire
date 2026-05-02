import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    console.log("🌱 Seeding database...");

    // ============ SITE SETTINGS ============
    const settings = [
        { key: "hero_title_1", value: "Creative" },
        { key: "hero_title_2", value: "Designer" },
        { key: "hero_title_3", value: "& DJ" },
        { key: "hero_subtitle", value: "Je conçois des identités visuelles uniques et crée des expériences sonores mémorables. Du branding à la scène, je transforme vos idées en réalité." },
        { key: "hero_status", value: "Disponible pour missions" },
        { key: "hero_search_status", value: "En recherche active" },
        { key: "hero_location", value: "Oued Zem · MA" },
        { key: "hero_stat_1_value", value: "7+" },
        { key: "hero_stat_1_label", value: "Années d'XP" },
        { key: "hero_stat_2_value", value: "120+" },
        { key: "hero_stat_2_label", value: "Projets livrés" },
        { key: "hero_stat_3_value", value: "50+" },
        { key: "hero_stat_3_label", value: "DJ Sets joués" },
        { key: "hero_image", value: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000" },
        { key: "about_title", value: "Je suis Mohamed Bouliani," },
        { key: "about_subtitle", value: "Designer & DJ" },
        { key: "about_bio_1", value: "Basé à Oued Zem, au cœur du Maroc, je suis un créateur multidisciplinaire passionné avec plus de 7 ans d'expérience dans le design visuel et la production musicale." },
        { key: "about_bio_2", value: "Mon approche combine créativité audacieuse et stratégie de marque pour livrer des projets qui ne se ressemblent pas. Du logo d'une startup locale aux sets DJ d'événements internationaux, chaque projet est une opportunité de repousser les limites." },
        { key: "about_bio_3", value: "Quand je ne suis pas en train de concevoir des identités visuelles, vous me trouverez probablement derrière les platines, à mixer de l'Electro, de l'Afro House, ou de l'Amapiano." },
        { key: "about_image", value: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" },
        { key: "about_stat_1_value", value: "7+" },
        { key: "about_stat_1_label", value: "Années d'XP" },
        { key: "about_stat_2_value", value: "50+" },
        { key: "about_stat_2_label", value: "DJ Sets joués" },
        { key: "contact_email", value: "simodev13@gmail.com" },
        { key: "contact_phone", value: "+212 600891594" },
        { key: "contact_location", value: "Oued Zem, Maroc · Distance ne pose aucune limite" },
        { key: "social_linkedin", value: "#" },
        { key: "social_github", value: "#" },
        { key: "social_instagram", value: "#" },
        { key: "social_twitter", value: "#" },
        { key: "social_spotify", value: "#" },
        { key: "footer_name", value: "Mohamed Bouliani" },
        { key: "footer_tagline", value: "Creative Designer & DJ" },
        { key: "marquee_items", value: "BRANDING,GRAPHIC DESIGN,VIDEO PRODUCTION,PHOTOGRAPHY,MERCH DESIGN,DJ & MUSIC,MOTION GRAPHICS,CONTENT WRITING,SOCIAL MEDIA,ELECTRO,AFRO HOUSE,BOOK COVERS" },
    ];

    for (const s of settings) {
        await prisma.siteSetting.upsert({
            where: { key: s.key },
            update: { value: s.value },
            create: { key: s.key, value: s.value },
        });
    }
    console.log("✅ Site settings seeded");

    // ============ SKILLS ============
    const skills = [
        { name: "Branding & Identity", level: 95, order: 0 },
        { name: "Video Editing", level: 88, order: 1 },
        { name: "Motion Graphics", level: 82, order: 2 },
        { name: "Graphic Design", level: 92, order: 3 },
        { name: "Photography", level: 78, order: 4 },
        { name: "DJ & Music Production", level: 85, order: 5 },
    ];
    for (const skill of skills) {
        await prisma.skill.create({ data: skill });
    }
    console.log("✅ Skills seeded");

    // ============ PROJECTS ============
    const projects = [
        {
            title: "NEXUS — AI SaaS Branding", subtitle: "AI Startup Identity", category: "branding",
            tags: "Logo,Brand Book,UI Design", image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1000", color: "cyan",
            description: "Identité complète pour une startup AI : du naming au design system.", order: 0,
        },
        {
            title: "CYBERSEC — Tech Branding", subtitle: "Cybersecurity Firm", category: "branding",
            tags: "Branding,Web Design", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000", color: "violet",
            description: "Branding futuriste pour une entreprise de cybersécurité.", order: 1,
        },
        {
            title: "ELECTRO — Event Branding", subtitle: "Event Series", category: "branding",
            tags: "Poster,Motion,DJ", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1000", color: "pink",
            description: "Direction artistique complète pour une série de events electro.", order: 2,
        },
        {
            title: "AFRO HOUSE — Music Project", subtitle: "Music Brand", category: "music",
            tags: "Logo,Cover Art,Merch", image: "https://images.unsplash.com/photo-1493225457124-71bcad56c700?auto=format&fit=crop&q=80&w=1000", color: "amber",
            description: "Identité visuelle pour un projet musical Afro House.", order: 3,
        },
        {
            title: "Social Media & Content", subtitle: "Content Strategy", category: "design",
            tags: "Instagram,Strategy", image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=1000", color: "emerald",
            description: "Direction de feed et templates pour créateurs.", order: 4,
        },
    ];
    for (const p of projects) {
        await prisma.project.create({ data: p });
    }
    console.log("✅ Projects seeded");

    // ============ CASE STUDIES ============
    const caseStudies = [
        {
            title: "NEXUS — AI Startup", category: "branding design", tags: "Branding,UI/UX,Brand Book",
            image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1000", color: "cyan",
            problem: "Startup AI sans identité cohérente.",
            solution: "Création d'une identité complète : logo, design system, et brand book 50+ pages.",
            result: "2M DHS levés en seed funding.", order: 0,
        },
        {
            title: "CYBERSECURITY FIRM", category: "branding video", tags: "Motion,Video,Branding",
            image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000", color: "violet",
            problem: "Entreprise de cybersécurité sans présence digitale.",
            solution: "Branding complet + vidéo corporate animée.",
            result: "+400% engagement LinkedIn en 3 mois.", order: 1,
        },
        {
            title: "ELECTRO NIGHT", category: "branding video music", tags: "Event,Poster,Motion",
            image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1000", color: "pink",
            problem: "Série de events electro sans identité visuelle.",
            solution: "Direction artistique complète + motion graphics.",
            result: "Sold out 3 events sur 3.", order: 2,
        },
        {
            title: "AFRO BEAUTY", category: "branding design", tags: "Branding,Packaging,Photography",
            image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=1000", color: "amber",
            problem: "Marque beauté naturelle sans visuels professionnels.",
            solution: "Branding + packaging design + shooting photo.",
            result: "+180% ventes e-commerce.", order: 3,
        },
    ];
    for (const cs of caseStudies) {
        await prisma.caseStudy.create({ data: cs });
    }
    console.log("✅ Case studies seeded");

    // ============ SERVICES ============
    const services = [
        {
            title: "Logo Design Package", description: "Logo professionnel avec variations, guidelines d'utilisation et fichiers print/web.",
            icon: "fa-pen-ruler", price: "à partir de 5 000 DHS",
            features: "3 concepts initiaux,Fichiers vectoriels (AI, SVG, PNG),Mini guide d'utilisation,2 rounds de révisions",
            color: "cyan", number: "01", featured: false, order: 0,
        },
        {
            title: "Full Brand Identity", description: "Naming → Logo → Couleurs → Typo → Brand Book complet. Votre marque de zéro à hero.",
            icon: "fa-trademark", price: "à partir de 15 000 DHS",
            features: "Logo + variations complètes,Palette couleurs + typographie,Brand Book PDF (40+ pages),Design system complet,Stationery + mockups",
            color: "violet", number: "02", featured: true, order: 1,
        },
        {
            title: "Social Media Kit", description: "Templates, identité de feed, et 30 posts prêts à publier pour lancer votre présence.",
            icon: "fa-hashtag", price: "à partir de 8 000 DHS",
            features: "30 templates Instagram/TikTok,Feed design cohérent,Story highlights + couvertures,Guide de stratégie contenu",
            color: "pink", number: "03", featured: false, order: 2,
        },
        {
            title: "Video Editing Package", description: "Montage professionnel, color grading, et sound design pour vos contenus vidéo.",
            icon: "fa-film", price: "à partir de 10 000 DHS",
            features: "Montage jusqu'à 5 min,Color grading avancé,Sound design + musique,2 rounds de révisions",
            color: "emerald", number: "04", featured: false, order: 3,
        },
    ];
    for (const s of services) {
        await prisma.service.create({ data: s });
    }
    console.log("✅ Services seeded");

    // ============ STATISTICS ============
    const stats = [
        { label: "Projets livrés", value: "120", suffix: null, icon: null, order: 0 },
        { label: "Clients satisfaits", value: "98", suffix: "%", icon: null, order: 1 },
        { label: "Pays touchés", value: "14", suffix: null, icon: null, order: 2 },
        { label: "Vues générées", value: "3", suffix: "M+", icon: null, order: 3 },
    ];
    for (const s of stats) {
        await prisma.statistic.create({ data: s });
    }
    console.log("✅ Statistics seeded");

    // ============ TESTIMONIALS ============
    const testimonials = [
        {
            name: "Youssef Amrani", role: "CEO, TechStart Morocco",
            content: "Mohamed a créé une identité visuelle exceptionnelle pour notre startup. Son sens du détail et sa créativité sont impressionnants. Recommande à 100%!",
            rating: 5, order: 0,
        },
        {
            name: "Sara Bennani", role: "Directrice Marketing, Luxe Beauty",
            content: "Le contenu vidéo qu'il a produit pour notre marque a généré plus de 500K vues en une semaine. Un vrai professionnel du début à la fin.",
            rating: 5, order: 1,
        },
        {
            name: "Karim Tazi", role: "Organisateur, Electro Night Series",
            content: "Le meilleur DJ de la région! Il a transformé nos événements avec une énergie incroyable. Le public était conquis à chaque set.",
            rating: 5, order: 2,
        },
    ];
    for (const t of testimonials) {
        await prisma.testimonial.create({ data: t });
    }
    console.log("✅ Testimonials seeded");

    // ============ GALLERY ITEMS ============
    const galleryItems = [
        { title: "Logo Design", category: "branding", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800", order: 0 },
        { title: "Brand Identity", category: "branding", image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800", order: 1 },
        { title: "Event Poster", category: "design", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800", order: 2 },
        { title: "Product Shot", category: "photo", image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=800", order: 3 },
        { title: "Music Cover", category: "music", image: "https://images.unsplash.com/photo-1493225457124-71bcad56c700?auto=format&fit=crop&q=80&w=800", order: 4 },
        { title: "Video Production", category: "video", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800", order: 5 },
        { title: "Social Content", category: "social", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800", order: 6 },
        { title: "Lifestyle Promo", category: "photo", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800", order: 7 },
    ];
    for (const g of galleryItems) {
        await prisma.galleryItem.create({ data: g });
    }
    console.log("✅ Gallery items seeded");

    // ============ DJ GENRES ============
    const genres = [
        { name: "Electro", icon: "⚡", color: "cyan", order: 0 },
        { name: "Afro House", icon: "🔥", color: "violet", order: 1 },
        { name: "Amapiano", icon: "🎹", color: "pink", order: 2 },
        { name: "Tech House", icon: "🤖", color: "emerald", order: 3 },
        { name: "Deep House", icon: "🌊", color: "blue", order: 4 },
        { name: "Melodic Techno", icon: "✨", color: "amber", order: 5 },
    ];
    for (const g of genres) {
        await prisma.dJGenre.create({ data: g });
    }
    console.log("✅ DJ genres seeded");

    // ============ DJ EQUIPMENT ============
    const equipment = [
        { name: "Pioneer CDJ-3000 x2", icon: "fa-record-vinyl", order: 0 },
        { name: "DJM-900NXS2 Mixer", icon: "fa-sliders", order: 1 },
        { name: "MacBook Pro M-series", icon: "fa-laptop", order: 2 },
        { name: "Ableton Live 12", icon: "fa-music", order: 3 },
        { name: "Shure SM58 + SE215", icon: "fa-headphones", order: 4 },
    ];
    for (const e of equipment) {
        await prisma.dJEquipment.create({ data: e });
    }
    console.log("✅ DJ equipment seeded");

    // ============ DJ PACKAGES ============
    const packages = [
        { name: "DJ Set Standard", duration: "3h", includes: "Mix personnalisé,Sonorisation comprise,Lights basiques", price: "3 000 DHS", order: 0 },
        { name: "DJ Set Premium", duration: "5h", includes: "Mix + transitions pro,Sonorisation complète,Lights LED", price: "6 000 DHS", order: 1 },
        { name: "DJ + VJ Experience", duration: "5h", includes: "DJ Set,Visual mapping,Live graphics", price: "10 000 DHS", order: 2 },
    ];
    for (const p of packages) {
        await prisma.dJPackage.create({ data: p });
    }
    console.log("✅ DJ packages seeded");

    console.log("\n🎉 Database seeded successfully!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
