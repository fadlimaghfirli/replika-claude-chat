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

/* Menu per role — grid 2 kolom tetap dari spesifikasi desain */
const NAV_BY_ROLE = {
    admin: [
        { key: "dashboard",    label: "Dashboard",   icon: LayoutDashboard, href: "/dashboard" },
        { key: "artikel",      label: "Artikel",     icon: FileText,         href: "/admin/artikel" },
        { key: "buku",         label: "Buku",        icon: BookOpen,         href: "/admin/buku" },
        { key: "hki",          label: "HKI",        icon: Award,            href: "/admin/hki" },
        { key: "pengguna",     label: "Pengguna",    icon: Users,           href: "/admin/pengguna" },
        { key: "data-master",  label: "Data Master", icon: Settings,        href: "/admin/data-master" },
    ],
    dosen: [
        { key: "dashboard",    label: "Dashboard",   icon: LayoutDashboard, href: "/dosen/dashboard" },
        { key: "artikel",      label: "Artikel",     icon: FileText,         href: "/dosen/artikel" },
        { key: "buku",         label: "Buku",        icon: BookOpen,         href: "/dosen/buku" },
        { key: "hki",          label: "HKI",         icon: Award,            href: "/dosen/hki" },
        { key: "klaim",        label: "Klaim",       icon: Users,           href: "/dosen/klaim" },
        { key: "profil",       label: "Profil",      icon: Settings,        href: "/profile" },
    ],
    mahasiswa: [
        { key: "dashboard",    label: "Dashboard",   icon: LayoutDashboard, href: "/mahasiswa/dashboard" },
        { key: "artikel",      label: "Artikel",     icon: FileText,         href: "/mahasiswa/artikel" },
        { key: "buku",         label: "Buku",        icon: BookOpen,         href: "/mahasiswa/buku" },
        { key: "hki",          label: "HKI",        icon: Award,            href: "/mahasiswa/hki" },
        { key: "klaim",        label: "Klaim",       icon: Users,           href: "/mahasiswa/klaim" },
        { key: "profil",       label: "Profil",      icon: Settings,        href: "/profile" },
    ],
};

const ROLE_GREETING = {
    admin: "Admin",
    dosen: "Dosen",
    mahasiswa: "Mahasiswa",
};

export default function Sidebar({ drawerOpen = false }) {
    const page = usePage();
    const url = page.url;
    const { auth } = page.props;
    const [collapsed, setCollapsed] = useState(false);

    const user = auth?.user;
    const role = user?.role ?? "mahasiswa";
    const navItems = NAV_BY_ROLE[role] ?? NAV_BY_ROLE.mahasiswa;
    const greeting = ROLE_GREETING[role] ?? "Pengguna";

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
                    <span className="replika-sidebar__user-name">
                        Hello, {user?.name ?? greeting}
                    </span>
                    <span className="replika-sidebar__user-email">{user?.email ?? "—"}</span>
                </div>
            </div>

            {/* Nav grid 2 kolom / 1 kolom (collapsed) */}
            <nav className="replika-sidebar__nav-grid-wrap">
                <div className={`replika-sidebar__nav-grid${collapsed ? " replika-sidebar__nav-grid--collapsed" : ""}`}>
                    {navItems.map(({ key, label, icon: Icon, href }) => {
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
