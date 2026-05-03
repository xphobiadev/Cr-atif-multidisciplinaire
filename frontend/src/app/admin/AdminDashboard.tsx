"use client";

import { useState } from "react";
import { ImageUploader } from "@/components/admin/ImageUploader";
import {
  addProject, deleteProject, toggleMessageRead, deleteMessage,
  toggleTestimonialActive, deleteTestimonial, addTestimonial,
  toggleServiceActive, deleteService, addService,
  toggleStatActive, deleteStat, addStat,
  addPage, deletePage, addNavigationItem, deleteNavigationItem,
} from "@/app/actions";
import SkillsTab from "@/components/admin/tabs/SkillsTab";
import CaseStudiesTab from "@/components/admin/tabs/CaseStudiesTab";
import GalleryTab from "@/components/admin/tabs/GalleryTab";
import DJTab from "@/components/admin/tabs/DJTab";
import SettingsTab from "@/components/admin/tabs/SettingsTab";
import ProjectsTab from "@/components/admin/tabs/ProjectsTab";
import ServicesTab from "@/components/admin/tabs/ServicesTab";
import StatsTab from "@/components/admin/tabs/StatsTab";
import TestimonialsTab from "@/components/admin/tabs/TestimonialsTab";
import MessagesTab from "@/components/admin/tabs/MessagesTab";
import CategoriesTab from "@/components/admin/tabs/CategoriesTab";
import BlogTab from "@/components/admin/tabs/BlogTab";
import ExperienceTab from "@/components/admin/tabs/ExperienceTab";
import MediaTab from "@/components/admin/tabs/MediaTab";

interface AdminDashboardProps {
  categoriesData: any[]; projectsData: any[]; messagesData: any[]; testimonialsData: any[];
  servicesData: any[]; statsData: any[]; pagesData: any[]; navigationData: any[];
  skillsData: any[]; caseStudiesData: any[]; galleryData: any[];
  djGenresData: any[]; djEquipmentData: any[]; djPackagesData: any[];
  blogData: any[]; experienceData: any[]; mediaData: any[];
  siteSettings: Record<string, string>;
}

export default function AdminDashboard({
  categoriesData, projectsData, messagesData, testimonialsData, servicesData, statsData,
  pagesData, navigationData, skillsData, caseStudiesData, galleryData,
  djGenresData, djEquipmentData, djPackagesData, siteSettings,
  blogData, experienceData, mediaData,
}: AdminDashboardProps) {
  const [pages, setPages] = useState(pagesData);
  const [navigation, setNavigation] = useState(navigationData);

  const [activeTab, setActiveTab] = useState("settings");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const unreadCount = messagesData.filter((m: any) => !m.read).length;

  const tabs = [
    { id: "settings", label: "Paramètres", icon: "⚙️" },
    { id: "messages", label: "Messages", badge: unreadCount, icon: "✉️" },
    { id: "categories", label: "Catégories", count: categoriesData.length, icon: "🏷️" },
    { id: "projects", label: "Projets", count: projectsData.length, icon: "📁" },
    { id: "caseStudies", label: "Case Studies", count: caseStudiesData.length, icon: "🔬" },
    { id: "skills", label: "Compétences", count: skillsData.length, icon: "⚡" },
    { id: "services", label: "Services", count: servicesData.length, icon: "🤝" },
    { id: "stats", label: "Statistiques", count: statsData.length, icon: "📊" },
    { id: "testimonials", label: "Témoignages", count: testimonialsData.length, icon: "💬" },
    { id: "gallery", label: "Galerie", count: galleryData.length, icon: "🖼️" },
    { id: "blog", label: "Blog", count: blogData.length, icon: "✍️" },
    { id: "experience", label: "Expérience", count: experienceData.length, icon: "💼" },
    { id: "media", label: "Médias", count: mediaData.length, icon: "📸" },
    { id: "dj", label: "DJ & Music", count: djGenresData.length + djEquipmentData.length + djPackagesData.length, icon: "💿" },
    { id: "pages", label: "Pages", count: pages.length, icon: "📄" },
    { id: "navigation", label: "Navigation", count: navigation.length, icon: "🧭" },
  ];

  const currentTab = tabs.find(t => t.id === activeTab);

  // Summary stats for the dashboard header cards
  const summaryCards = [
    { label: "Projets", value: projectsData.length, icon: "📁", gradient: "linear-gradient(135deg, var(--accent), #A1824A)" },
    { label: "Messages", value: messagesData.length, icon: "✉️", gradient: "linear-gradient(135deg, #E0BFB8, #C49F96)", badge: unreadCount },
    { label: "Services", value: servicesData.length, icon: "🤝", gradient: "linear-gradient(135deg, #8A9BA8, #6B7B88)" },
    { label: "Témoignages", value: testimonialsData.length, icon: "💬", gradient: "linear-gradient(135deg, #D4AF37, #B08D26)" },
  ];

  return (
    <div className="admin-root">

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="admin-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`admin-sidebar ${isMobileMenuOpen ? "admin-sidebar--open" : ""}`}>
        <div className="admin-sidebar-header">
          <div className="admin-logo">
            <div className="admin-logo-icon">MB</div>
            <div className="admin-logo-text">Admin<span style={{ color: "var(--accent)" }}>Panel</span></div>
          </div>
        </div>

        <div className="admin-sidebar-nav">
          <div className="admin-nav-label">Menu Principal</div>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => { setActiveTab(tab.id); setIsMobileMenuOpen(false); }}
              className={`admin-nav-item ${activeTab === tab.id ? "admin-nav-item--active" : ""}`}
            >
              <div className={`admin-nav-icon ${activeTab === tab.id ? "admin-nav-icon--active" : ""}`}>
                <span>{tab.icon}</span>
              </div>
              <span className="admin-nav-text">{tab.label}</span>
              {tab.badge && tab.badge > 0 && <span className="admin-badge admin-badge--danger">{tab.badge}</span>}
              {!tab.badge && tab.count !== undefined && tab.count > 0 && <span className={`admin-badge ${activeTab === tab.id ? "admin-badge--active" : ""}`}>{tab.count}</span>}
            </button>
          ))}
        </div>

        <div className="admin-sidebar-footer">
          <a href="/" target="_blank" className="admin-view-site-btn">
            <span>🌐</span> Voir le site
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        {/* Glow Effects */}
        <div className="admin-glow admin-glow--accent" />
        <div className="admin-glow admin-glow--rose" />

        {/* Top Header */}
        <header className="admin-header">
          <div className="admin-header-left">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="admin-mobile-toggle"
            >
              <div /><div /><div />
            </button>
            <h1 className="admin-page-title">
              <span className="admin-page-icon">{currentTab?.icon}</span>
              {currentTab?.label}
            </h1>
          </div>
          <div className="admin-header-right">
            <div className="admin-date-badge">📅 {new Date().toLocaleDateString('fr-FR')}</div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div id="admin-scroll-container" className="admin-content custom-scroll">
          <div className="admin-content-inner">

            {/* Summary Cards — Show only on settings tab */}
            {activeTab === "settings" && (
              <div className="admin-summary-grid">
                {summaryCards.map(card => (
                  <div key={card.label} className="admin-summary-card">
                    <div className="admin-summary-icon" style={{ background: card.gradient }}>
                      <span>{card.icon}</span>
                    </div>
                    <div className="admin-summary-info">
                      <div className="admin-summary-value">
                        {card.value}
                        {card.badge !== undefined && card.badge > 0 && (
                          <span className="admin-summary-badge">{card.badge} non lu{card.badge > 1 ? "s" : ""}</span>
                        )}
                      </div>
                      <div className="admin-summary-label">{card.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* INJECTED ADMIN CONTENT */}
            {activeTab === "settings" && <SettingsTab siteSettings={siteSettings} />}
            {activeTab === "categories" && <CategoriesTab categoriesData={categoriesData} />}
            {activeTab === "skills" && <SkillsTab skillsData={skillsData} />}
            {activeTab === "caseStudies" && <CaseStudiesTab caseStudiesData={caseStudiesData} categoriesData={categoriesData} />}
            {activeTab === "gallery" && <GalleryTab galleryData={galleryData} categoriesData={categoriesData} />}
            {activeTab === "blog" && <BlogTab blogData={blogData} />}
            {activeTab === "experience" && <ExperienceTab experienceData={experienceData} />}
            {activeTab === "media" && <MediaTab mediaData={mediaData} />}
            {activeTab === "dj" && <DJTab djGenresData={djGenresData} djEquipmentData={djEquipmentData} djPackagesData={djPackagesData} />}

            {activeTab === "projects" && <ProjectsTab projectsData={projectsData} categoriesData={categoriesData} />}
            {activeTab === "services" && <ServicesTab servicesData={servicesData} />}
            {activeTab === "stats" && <StatsTab statsData={statsData} />}
            {activeTab === "testimonials" && <TestimonialsTab testimonialsData={testimonialsData} />}
            {activeTab === "messages" && <MessagesTab messagesData={messagesData} />}

            {/* VERY SIMPLE PAGES AND NAVIGATION PRESERVATION */}
            {activeTab === "pages" && <div className="admin-card"><h2 className="admin-section-title">Pages (En cours de refonte)</h2><form action={async (fd) => { await addPage({ title: fd.get("title") as string, slug: fd.get("slug") as string }); }}><input name="title" className="admin-input" placeholder="Titre" /><button className="admin-btn-primary mt-2">Add</button></form></div>}
            {activeTab === "navigation" && <div className="admin-card"><h2 className="admin-section-title">Nav (En cours de refonte)</h2><form action={async (fd) => { await addNavigationItem({ label: fd.get("label") as string, url: fd.get("url") as string }); }}><input name="label" className="admin-input" placeholder="Label" /><input name="url" className="admin-input mt-2" placeholder="URL" /><button className="admin-btn-primary mt-2">Add</button></form></div>}

          </div>
        </div>
      </main>

      <style>{`
        /* ═══════════════════════════════════
           ADMIN DASHBOARD DESIGN SYSTEM
           ═══════════════════════════════════ */

        .admin-root {
          display: flex;
          height: 100vh;
          color: white;
          overflow: hidden;
          background: var(--bg);
          font-family: 'Orange Avenue', sans-serif;
        }

        /* Custom Scrollbar */
        .custom-scroll::-webkit-scrollbar { width: 6px; }
        .custom-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-scroll::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 100px; }
        .custom-scroll::-webkit-scrollbar-thumb:hover { background: var(--accent); }

        /* ── Overlay ── */
        .admin-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          z-index: 40;
          backdrop-blur: blur(4px);
        }

        /* ── Sidebar ── */
        .admin-sidebar {
          position: fixed;
          inset: 0 auto 0 0;
          width: 260px;
          border-right: 1px solid rgba(255,255,255,0.05);
          backdrop-filter: blur(40px);
          display: flex;
          flex-direction: column;
          z-index: 50;
          transition: transform 0.3s ease;
          transform: translateX(-100%);
          background: rgba(17, 17, 24, 0.97);
        }
        .admin-sidebar--open { transform: translateX(0); }

        @media (min-width: 1024px) {
          .admin-sidebar {
            position: relative;
            transform: translateX(0);
          }
          .admin-overlay { display: none; }
          .admin-mobile-toggle { display: none !important; }
        }

        .admin-sidebar-header {
          height: 72px;
          display: flex;
          align-items: center;
          padding: 0 20px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        .admin-logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .admin-logo-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 15px;
          color: white;
          background: linear-gradient(135deg, var(--accent), #A1824A);
          box-shadow: 0 0 20px var(--accent-glow);
        }

        .admin-logo-text {
          font-weight: 700;
          font-size: 17px;
          letter-spacing: 0.5px;
        }

        .admin-sidebar-nav {
          flex: 1;
          overflow-y: auto;
          padding: 20px 12px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .admin-nav-label {
          font-size: 11px;
          font-weight: 700;
          color: rgba(255,255,255,0.3);
          text-transform: uppercase;
          letter-spacing: 1.5px;
          padding: 0 12px;
          margin-bottom: 12px;
        }

        .admin-nav-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 500;
          color: rgba(255,255,255,0.5);
          background: transparent;
          border: 1px solid transparent;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
          font-family: 'Orange Avenue', sans-serif;
        }

        .admin-nav-item:hover {
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.8);
        }

        .admin-nav-item--active {
          background: linear-gradient(135deg, rgba(201,169,110,0.12), rgba(201,169,110,0.04));
          border-color: rgba(201,169,110,0.15);
          color: white;
          box-shadow: inset 0 1px rgba(255,255,255,0.06);
        }

        .admin-nav-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          background: rgba(255,255,255,0.04);
          transition: all 0.2s;
          flex-shrink: 0;
        }

        .admin-nav-icon--active {
          background: linear-gradient(135deg, var(--accent), #A1824A);
          box-shadow: 0 4px 12px var(--accent-glow);
        }

        .admin-nav-icon span { font-size: 14px; line-height: 1; }

        .admin-nav-text { flex: 1; }

        .admin-badge {
          font-size: 10px;
          padding: 2px 8px;
          border-radius: 6px;
          font-weight: 600;
          font-family: 'JetBrains Mono', monospace;
          background: rgba(255,255,255,0.05);
          color: rgba(255,255,255,0.4);
        }

        .admin-badge--active {
          background: rgba(0,0,0,0.25);
          color: rgba(255,255,255,0.5);
        }

        .admin-badge--danger {
          background: linear-gradient(135deg, #F43F5E, #E11D48);
          color: white;
          font-weight: 700;
          box-shadow: 0 0 12px rgba(244,63,94,0.4);
          border-radius: 100px;
        }

        .admin-sidebar-footer {
          padding: 16px;
          border-top: 1px solid rgba(255,255,255,0.05);
        }

        .admin-view-site-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 20px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          color: white;
          text-decoration: none;
          background: linear-gradient(135deg, var(--accent), #A1824A);
          box-shadow: 0 4px 20px var(--accent-glow);
          transition: all 0.2s ease;
        }

        .admin-view-site-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 24px var(--accent-glow);
        }

        /* ── Main Content ── */
        .admin-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
          overflow: hidden;
          position: relative;
        }

        .admin-glow {
          position: absolute;
          pointer-events: none;
          border-radius: 50%;
          filter: blur(120px);
        }

        .admin-glow--accent {
          top: -40px;
          right: -40px;
          width: 384px;
          height: 384px;
          background: rgba(201,169,110,0.08); /* Warm gold soft glow */
        }

        .admin-glow--rose {
          bottom: 160px;
          left: 160px;
          width: 384px;
          height: 384px;
          background: rgba(224,191,184,0.05); /* Warm rose soft glow */
        }

        .admin-header {
          height: 60px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          backdrop-filter: blur(20px);
          z-index: 10;
          background: rgba(10, 10, 15, 0.85);
        }

        @media (min-width: 1024px) {
          .admin-header { padding: 0 32px; }
        }

        .admin-header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .admin-mobile-toggle {
          width: 40px;
          height: 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          border-radius: 8px;
          background: rgba(255,255,255,0.05);
          border: none;
          cursor: pointer;
          color: rgba(255,255,255,0.5);
          transition: all 0.2s;
        }

        .admin-mobile-toggle:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }

        .admin-mobile-toggle div {
          width: 18px;
          height: 2px;
          background: currentColor;
          border-radius: 100px;
        }

        .admin-page-title {
          font-size: 18px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .admin-page-icon { font-size: 20px; }

        .admin-header-right { display: flex; align-items: center; gap: 12px; }

        .admin-date-badge {
          font-size: 12px;
          color: rgba(255,255,255,0.4);
          font-family: 'JetBrains Mono', monospace;
          padding: 6px 12px;
          border-radius: 8px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.05);
        }

        .admin-content {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
          z-index: 10;
        }

        @media (min-width: 640px) { .admin-content { padding: 24px; } }
        @media (min-width: 1024px) { .admin-content { padding: 32px; } }

        .admin-content-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding-bottom: 80px;
        }

        /* ── Summary Cards ── */
        .admin-summary-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 16px;
          margin-bottom: 32px;
          animation: fadeIn 0.4s ease-out forwards;
        }

        .admin-summary-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 20px 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          transition: all 0.3s ease;
        }

        .admin-summary-card:hover {
          border-color: var(--border-hover);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }

        .admin-summary-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          flex-shrink: 0;
        }

        .admin-summary-info { flex: 1; }

        .admin-summary-value {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: -0.02em;
          display: flex;
          align-items: baseline;
          gap: 8px;
        }

        .admin-summary-badge {
          font-size: 11px;
          color: var(--emerald);
          font-weight: 600;
        }

        .admin-summary-label {
          font-size: 13px;
          color: var(--text-muted);
          font-weight: 500;
          margin-top: 2px;
        }

        /* ── Admin Card & Form Elements ── */
        .admin-card {
          background: var(--bg-card);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 32px;
          transition: border-color 0.3s ease;
        }
        .admin-card:hover {
          border-color: var(--border-hover);
        }

        .admin-section-title {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .input-group label {
          font-size: 13px;
          color: var(--text-muted);
          font-weight: 600;
        }

        .input-field, .admin-input {
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          padding: 12px 16px;
          border-radius: var(--radius-sm);
          width: 100%;
          color: white;
          outline: none;
          transition: all 0.3s;
          font-family: 'Orange Avenue', sans-serif;
          font-size: 14px;
        }
        .input-field:focus, .admin-input:focus {
          border-color: var(--accent);
          background: rgba(201, 169, 110, 0.05);
          box-shadow: 0 0 0 3px var(--accent-glow);
        }

        .btn-primary, .admin-btn-primary {
          background: linear-gradient(135deg, var(--accent), #A1824A);
          color: white;
          font-family: 'Orange Avenue', sans-serif;
          font-weight: 700;
          font-size: 14px;
          padding: 12px 28px;
          border-radius: 100px;
          transition: all 0.3s;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 4px 15px var(--accent-glow);
        }
        .btn-primary:hover, .admin-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px var(--accent-glow);
        }

        .card {
          background: rgba(255, 255, 255, 0.02);
          border-radius: 16px;
          padding: 24px;
          border: 1px solid rgba(255,255,255,0.05);
        }

        .mt-2 { margin-top: 8px; }

        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

