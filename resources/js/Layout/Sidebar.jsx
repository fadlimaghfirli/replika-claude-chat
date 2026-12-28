import { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import {
    LayoutDashboard,
    FileText,
    BookOpen,
    Award,
    Users,
    Settings,
    PanelLeftClose,
    PanelLeftOpen,
} from "lucide-react";

const NAV_ITEMS = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { key: "artikel",   label: "Artikel",   icon: FileText,         href: "/admin/artikel" },
    { key: "buku",      label: "Buku",       icon: BookOpen,         href: "/admin/buku" },
    { key: "hki",       label: "HKI",        icon: Award,            href: "/admin/hki" },
    { key: "pengguna",  label: "Pengguna",   icon: Users,            href: "/admin/pengguna" },
    { key: "data-master", label: "Data Master", icon: Settings,      href: "/admin/data-master" },
];

export default function Sidebar({ drawerOpen = false }) {
    const { url } = usePage();
    const [collapsed, setCollapsed] = useState(false);

    const isActive = (href) =>
        url === href || (href !== "/dashboard" && url.startsWith(href));

    return (
        <aside className={[
            "replika-sidebar",
            collapsed ? "replika-sidebar--collapsed" : "",
            drawerOpen ? "replika-sidebar--open" : "",
        ].filter(Boolean).join(" ")}>
            {/* Tombol collapse */}
            <div className="replika-sidebar__collapse-btn">
                <button
                    className="replika-sidebar__collapse-icon"
                    onClick={() => setCollapsed(!collapsed)}
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    title={collapsed ? "Expand" : "Collapse"}
                >
                    {collapsed
                        ? <PanelLeftOpen size={18} strokeWidth={1.75} />
                        : <PanelLeftClose size={18} strokeWidth={1.75} />
                    }
                </button>
            </div>

            {/* User profile card — hidden when collapsed */}
            <div className="replika-sidebar__profile">
                <div className="replika-sidebar__avatar-wrap">
                    <img
                        src="/images/avatar-placeholder.png"
                        alt="Avatar"
                        className="replika-sidebar__avatar"
                        onError={(e) => {
                            e.target.style.display = "none";
                            e.target.nextSibling.style.display = "flex";
                        }}
                    />
                    <div className="replika-sidebar__avatar-fallback" style={{ display: "none" }}>
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                            <circle cx="20" cy="16" r="8" fill="#94a3b8" />
                            <ellipse cx="20" cy="34" rx="13" ry="8" fill="#94a3b8" />
                        </svg>
                    </div>
                </div>
                <div className="replika-sidebar__user-info">
                    <span className="replika-sidebar__user-name">Hello, Admin</span>
                    <span className="replika-sidebar__user-email">admin@replika.ac.id</span>
                </div>
            </div>

            {/* Nav grid 2 kolom / 1 kolom (collapsed) */}
            <nav className="replika-sidebar__nav-grid-wrap">
                <div className={`replika-sidebar__nav-grid${collapsed ? " replika-sidebar__nav-grid--collapsed" : ""}`}>
                    {NAV_ITEMS.map(({ key, label, icon: Icon, href }) => {
                        const active = isActive(href);
                        return (
                            <Link
                                key={key}
                                href={href}
                                className={[
                                    "replika-sidebar__tile",
                                    active ? "replika-sidebar__tile--active" : "",
                                ].join(" ")}
                            >
                                <Icon
                                    size={22}
                                    className="replika-sidebar__tile-icon"
                                    strokeWidth={1.75}
                                />
                                <span className="replika-sidebar__tile-label">{label}</span>
                                {/* Tooltip muncul di collapsed mode via CSS */}
                                <span className="replika-sidebar__tile-tooltip">{label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>

            {/* Nav link publik — hanya tampil di mobile drawer */}
            <div className="replika-sidebar__mobile-nav">
                <Link href="/">Beranda</Link>
                <Link href="/tentang">Tentang</Link>
                <Link href="/panduan">Panduan</Link>
            </div>
        </aside>
    );
}
