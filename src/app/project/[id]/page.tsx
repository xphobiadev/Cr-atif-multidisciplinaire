import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import ProjectVisualizer from "@/components/ProjectVisualizer";

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const project = await prisma.project.findUnique({ where: { id: resolvedParams.id } });
    if (!project) return notFound();

    const settingsRaw = await prisma.siteSetting.findMany();
    const s: Record<string, string> = {};
    settingsRaw.forEach(st => { s[st.key] = st.value; });

    const tags = project.tags.split(",");

    const cat = project.category.toLowerCase();
    const isTech = cat.includes("tech") || cat.includes("cyber") || cat.includes("web");
    const isSound = cat.includes("sound") || cat.includes("audio") || cat.includes("dj");
    const isEvent = cat.includes("event") || cat.includes("festival");

    return (
        <>
            <Navigation />
            <main className="bg-bg min-h-screen pt-32 pb-24 relative selection:bg-text selection:text-bg">

                <div className="container relative z-10 max-w-5xl mx-auto">

                    <Link href="/#portfolio" className="inline-flex items-center gap-4 text-text-muted hover:text-text font-inter text-sm uppercase tracking-widest transition-colors mb-16">
                        <span className="w-8 h-[1px] bg-border" />
                        Retour aux collections
                    </Link>

                    {/* QUIET LUXURY HEADER */}
                    <div className="max-w-3xl mb-16">
                        <div className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted mb-6 flex items-center gap-4">
                            <span>01 // {project.category}</span>
                            {isTech && <span className="text-accent">● SECURE INFRASTRUCTURE</span>}
                        </div>
                        <h1 className="font-instrument text-5xl md:text-7xl mb-6 leading-[1.1] tracking-tight">{project.title}</h1>
                        <p className="font-inter text-xl text-text-secondary leading-relaxed bg-bg-elevated p-6 border-l-2 border-border">{project.subtitle}</p>
                    </div>

                    {/* EDITORIAL HERO IMAGE */}
                    <div className="w-full aspect-[16/9] mb-24 overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.6)]">
                        <img
                            src={project.image}
                            alt={project.title}
                            className={`w-full h-full object-cover ${isTech ? 'filter contrast-125 grayscale-[20%]' : ''}`}
                        />
                    </div>

                    {/* PROJECT ARCHAEOLOGY (CONTENT GRID) */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24">

                        {/* LEFT METADATA */}
                        <div className="md:col-span-4 flex flex-col gap-12 sticky top-32 h-fit">
                            <div>
                                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted mb-4 border-b border-border pb-2">Discipline</h4>
                                <div className="font-inter text-lg">{project.category}</div>
                            </div>

                            <div>
                                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted mb-4 border-b border-border pb-2">Technologies / Tools</h4>
                                <div className="flex flex-wrap gap-2">
                                    {tags.map((tag, i) => (
                                        <span key={i} className="font-inter text-sm px-3 py-1 bg-bg-elevated border border-border text-text-secondary">
                                            {tag.trim()}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* CREDLY BADGES FOR TECH */}
                            {isTech && (
                                <div>
                                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4 border-b border-border pb-2">Certifications Authentifiées</h4>
                                    <div className="flex flex-col gap-3">
                                        <div className="flex items-center gap-4 bg-bg-elevated p-4 border border-accent/20">
                                            <i className="fa-solid fa-shield-halved text-accent text-xl"></i>
                                            <div>
                                                <div className="font-mono text-sm text-text">OSCP Certified</div>
                                                <div className="font-mono text-xs text-text-muted">ID: 8492-SEC</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* SOUND ARCHITECTURE PLOTS */}
                            {isSound && (
                                <div>
                                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-emerald mb-4 border-b border-border pb-2">System Plot</h4>
                                    <div className="h-48 bg-bg-elevated border border-border flex items-center justify-center overflow-hidden relative">
                                        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#50C878 1px, transparent 1px)", backgroundSize: "10px 10px" }} />
                                        <i className="fa-solid fa-tower-broadcast text-emerald/50 text-6xl"></i>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* RIGHT MAIN CONTENT (ARCHÉOLOGIE) */}
                        <div className="md:col-span-8 font-inter text-lg text-text-secondary leading-relaxed">

                            <h2 className="font-instrument text-4xl mb-8 text-text">01. Problématique & Vision</h2>
                            <div className="mb-16 whitespace-pre-wrap">
                                {project.description || "Une vision stratégique nécessitant une exécution technique de haut niveau."}
                            </div>

                            {/* CONDITIONAL RENDERINGS PER UNIVERSE */}
                            {isTech && (
                                <div className="mb-16">
                                    <h2 className="font-instrument text-4xl mb-8 text-text">02. Rapport d'Ingénierie (Cyber Chic)</h2>
                                    <div className="bg-[#0D0D0D] border border-accent/30 p-6 font-mono text-sm overflow-x-auto shadow-[0_0_30px_rgba(0,229,255,0.05)]">
                                        <div className="text-accent mb-4"># // [SYSTEM_AUDIT_LOG_EXECUTION]</div>
                                        <div className="text-emerald mb-2">&gt; Initializing advanced persistent payload... OK</div>
                                        <div className="text-text-muted mb-2">&gt; Bypassing WAF constraints... OK</div>
                                        <div className="text-white mb-4">&gt; 0-day vulnerability successfully mapped to abstract syntax tree.</div>
                                        <pre className="text-text-muted">
                                            {`const executeAudit = async (target) => {
  const result = await performDeepScan(target);
  if (result.vulnerabilities.length > 0) {
      deployRemediation(result);
  }
  return SecureState.VERIFIED;
};`}
                                        </pre>
                                    </div>
                                </div>
                            )}

                            {isSound && (
                                <div className="mb-16">
                                    <h2 className="font-instrument text-4xl mb-8 text-text">02. Architecture Sonore (Visualisation)</h2>
                                    <div className="w-full h-64 bg-black border border-emerald/20 relative overflow-hidden flex items-end">
                                        {/* GSAP React Client Component handles the audio visualization effect */}
                                        <ProjectVisualizer />
                                    </div>
                                    <p className="text-sm text-text-muted mt-4 font-mono">Real-time spectrum analysis of the live master channel.</p>
                                </div>
                            )}

                            {(isEvent || (!isTech && !isSound)) && (
                                <div className="mb-16">
                                    <h2 className="font-instrument text-4xl mb-8 text-text">02. Archéologie du Processus</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                        <div className="bg-bg-elevated p-8 border border-border group hover:border-text-muted transition-colors">
                                            <div className="font-mono text-xs text-text-muted mb-4 uppercase">Concept Initial</div>
                                            <h3 className="font-instrument text-2xl text-text mb-4">Sketches & Wireframes</h3>
                                            <p className="text-base">La genèse de l'idée. Des croquis bruts pour capturer l'essence de l'expérience utilisateur et les dynamiques spatiales.</p>
                                        </div>
                                        <div className="bg-bg-elevated p-8 border border-border group hover:border-text-muted transition-colors">
                                            <div className="font-mono text-xs text-text-muted mb-4 uppercase">Exécution Technique</div>
                                            <h3 className="font-instrument text-2xl text-text mb-4">Production & Rendu</h3>
                                            <p className="text-base">Passage à l'échelle via des outils spécialisés garantissant un résultat final au pixel près, validé en conditions réelles.</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </main>
            <Footer settings={s} />
        </>
    );
}
