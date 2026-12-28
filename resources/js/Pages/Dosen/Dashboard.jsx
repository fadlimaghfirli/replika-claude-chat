import AuthenticatedLayout from "@/Layout/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { BookOpen } from "lucide-react";

export default function Dashboard() {
    return (
        <AuthenticatedLayout>
            <Head title="Dashboard Dosen" />
            <div className="replika-page-header">
                <div className="replika-page-title-badge">
                    <BookOpen size={16} color="#3361ff" />
                    <span>Dashboard Dosen</span>
                </div>
            </div>

            <div className="replika-dashboard-content">
                <div className="replika-placeholder-banner">
                    <p className="replika-placeholder-banner__title">Area Dosen</p>
                    <p className="replika-placeholder-banner__desc">
                        Halaman ini akan berisi publikasi yang melibatkan Anda sebagai
                        pembimbing atau co-author. Fitur dalam pengembangan.
                    </p>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
