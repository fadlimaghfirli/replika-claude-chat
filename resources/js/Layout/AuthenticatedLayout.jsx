import { useState } from "react";
import Topbar from "@/Layout/Topbar";
import Sidebar from "@/Layout/Sidebar";

export default function AuthenticatedLayout({ children }) {
    const [drawerOpen, setDrawerOpen] = useState(false);

    return (
        <div className="replika-shell">
            <Topbar onMenuClick={() => setDrawerOpen(!drawerOpen)} />

            {/* Overlay untuk menutup drawer saat klik di luar */}
            <div
                className={`replika-sidebar-overlay${drawerOpen ? " replika-sidebar-overlay--open" : ""}`}
                onClick={() => setDrawerOpen(false)}
            />

            <div className="replika-body">
                <Sidebar drawerOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
                <main className="replika-main">{children}</main>
            </div>
        </div>
    );
}
