import Topbar from "@/Layout/Topbar";
import Sidebar from "@/Layout/Sidebar";

export default function AuthenticatedLayout({ children }) {
    return (
        <div className="replika-shell">
            <Topbar />
            <div className="replika-body">
                <Sidebar />
                <main className="replika-main">{children}</main>
            </div>
        </div>
    );
}
