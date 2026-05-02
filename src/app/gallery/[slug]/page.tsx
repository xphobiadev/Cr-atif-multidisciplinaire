import { prisma } from "@/lib/prisma";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import GalleryGrid from "@/components/GalleryGrid";
import Link from "next/link";

export const revalidate = 60;

export default async function GalleryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const settingsRaw = await prisma.siteSetting.findMany();
    const s: Record<string, string> = {};
    settingsRaw.forEach(st => { s[st.key] = st.value; });

    // Fetch gallery items matching the category (slug)
    const allItems = await prisma.galleryItem.findMany({
        where: { active: true },
        orderBy: { order: "asc" },
    });

    // Match items by category (case-insensitive, slug-friendly)
    const categoryItems = allItems.filter(item => {
        const itemSlug = item.category.toLowerCase().replace(/\s+/g, '-');
        const itemTitle = item.title.toLowerCase().replace(/\s+/g, '-');
        return itemSlug === slug || itemTitle === slug || item.category.toLowerCase() === slug;
    });

    // Serialize for the client component
    const serializedItems = categoryItems.map(item => ({
        id: item.id,
        title: item.title,
        image: item.image,
        category: item.category,
    }));

    // Get a nice display name from the slug
    const displayName = slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

    return (
        <>
            <Navigation />
            <main>
                <section style={{ minHeight: "100vh", paddingTop: "120px", paddingBottom: "64px", background: "var(--bg)" }}>
                    <div className="container">

                        {/* Back Link */}
                        <Link href="/#gallery" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--accent)", fontSize: "14px", fontWeight: 600, textDecoration: "none", marginBottom: "32px" }}>
                            ← Retour aux disciplines
                        </Link>

                        {/* Header */}
                        <div style={{ marginBottom: "48px" }}>
                            <div className="label" style={{ marginBottom: "12px" }}>{displayName}</div>
                            <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", marginBottom: "16px" }}>
                                <span style={{ background: "linear-gradient(135deg, var(--gold), var(--rose))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{displayName}</span>
                            </h1>
                            <p style={{ color: "var(--text-muted)", fontSize: "15px", maxWidth: "560px" }}>
                                {serializedItems.length > 0
                                    ? `${serializedItems.length} élément${serializedItems.length > 1 ? "s" : ""} dans cette catégorie.`
                                    : "Aucun élément dans cette catégorie pour le moment. Ajoutez-en depuis le tableau de bord admin."
                                }
                            </p>
                        </div>

                        {/* Gallery Grid or Empty State */}
                        {serializedItems.length > 0 ? (
                            <GalleryGrid items={serializedItems} />
                        ) : (
                            <div className="card" style={{ padding: "64px", textAlign: "center" }}>
                                <div style={{ fontSize: "48px", marginBottom: "16px" }}>📁</div>
                                <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>Cette galerie est vide</h3>
                                <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "24px" }}>
                                    Rendez-vous sur le <strong>tableau de bord admin</strong> pour ajouter des éléments dans la catégorie &quot;{displayName}&quot;.
                                </p>
                                <Link href="/admin" className="btn-primary" style={{ padding: "14px 32px" }}>
                                    Aller au dashboard →
                                </Link>
                            </div>
                        )}

                    </div>
                </section>
            </main>
            <Footer settings={s} />
        </>
    );
}
