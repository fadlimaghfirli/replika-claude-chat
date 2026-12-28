import { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import SearchModal from "@/Layout/SearchModal";

export default function Topbar({ onMenuClick }) {
    const [datetime, setDatetime] = useState(new Date());
    const [searchOpen, setSearchOpen] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setDatetime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const handler = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "k") {
                e.preventDefault();
                setSearchOpen(true);
            }
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, []);

    const formatDate = (d) =>
        d.toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        });

    const formatTime = (d) =>
        d.toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
        });

    return (
        <>
            <header className="replika-topbar">
                {/* Hamburger — mobile only */}
                <button
                    className="replika-topbar__hamburger"
                    onClick={onMenuClick}
                    aria-label="Buka menu"
                    type="button"
                >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/>
                    </svg>
                </button>

                {/* Brand */}
                <div className="replika-topbar__brand">
                    <span className="replika-topbar__brand-icon">
                        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                            <rect width="32" height="32" rx="8" fill="#EEF2FF" />
                            <path
                                d="M8 10c0 0 2-1 8-1s8 1 8 1v13c0 0-2-1-8-1s-8 1-8 1V10z"
                                stroke="#3361ff"
                                strokeWidth="1.5"
                                fill="none"
                            />
                            <path d="M16 9v13" stroke="#3361ff" strokeWidth="1.5" />
                        </svg>
                    </span>
                    <span className="replika-topbar__brand-name">REPLIKA</span>
                </div>

                {/* Primary nav links */}
                <nav className="replika-topbar__nav">
                    <Link href="/" className="replika-topbar__nav-link">Beranda</Link>
                    <Link href="/tentang" className="replika-topbar__nav-link">Tentang</Link>
                    <Link href="/panduan" className="replika-topbar__nav-link">Panduan</Link>
                </nav>

                {/* Search pill bar — desktop only */}
                <button
                    className="replika-topbar__search"
                    onClick={() => setSearchOpen(true)}
                    aria-label="Buka pencarian"
                    type="button"
                >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="6.5" cy="6.5" r="5" stroke="#94a3b8" strokeWidth="1.5" />
                        <path d="M10.5 10.5L14 14" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <span className="replika-topbar__search-placeholder">Cari publikasi ilmiah ...</span>
                    <span className="replika-topbar__search-shortcut">Ctrl + K</span>
                </button>

                {/* Meta: datetime + search icon (mobile) + notification */}
                <div className="replika-topbar__meta">
                    <div className="replika-topbar__datetime">
                        <span className="replika-topbar__date">{formatDate(datetime)}</span>
                        <span className="replika-topbar__time">{formatTime(datetime)}</span>
                    </div>
                    {/* Search icon — mobile only via CSS */}
                    <button
                        className="replika-topbar__search-btn"
                        onClick={() => setSearchOpen(true)}
                        aria-label="Buka pencarian"
                        type="button"
                    >
                        <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                            <circle cx="6.5" cy="6.5" r="5" stroke="#4d5e80" strokeWidth="1.5" />
                            <path d="M10.5 10.5L14 14" stroke="#4d5e80" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    </button>
                    <button className="replika-topbar__notif" aria-label="Notifikasi">
                        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                            <path
                                d="M10 2a6 6 0 0 0-6 6v3l-1.5 2.5h15L16 11V8a6 6 0 0 0-6-6z"
                                stroke="#4d5e80"
                                strokeWidth="1.5"
                                fill="none"
                            />
                            <path d="M8.5 15.5a1.5 1.5 0 0 0 3 0" stroke="#4d5e80" strokeWidth="1.5" />
                        </svg>
                        <span className="replika-topbar__notif-dot" />
                    </button>
                </div>
            </header>

            <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        </>
    );
}
