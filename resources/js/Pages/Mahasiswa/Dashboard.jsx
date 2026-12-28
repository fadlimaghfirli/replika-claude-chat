import AuthenticatedLayout from "@/Layout/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { GraduationCap } from "lucide-react";

export default function Dashboard() {
    return (
        <AuthenticatedLayout>
            <Head title="Dashboard Mahasiswa" />
            <div className="replika-page-header">
                <div className="replika-page-title-badge">
                    <GraduationCap size={16} color="#3361ff" />
                    <span>Dashboard Mahasiswa</span>
                </div>
            </div>

            <div className="replika-dashboard-content">
                <div className="replika-placeholder-banner">
                    <p className="replika-placeholder-banner__title">Area Mahasiswa</p>
                    <p className="replika-placeholder-banner__desc">
                        Halaman ini akan berisi publikasi milik Anda beserta status
                        pengajuan dan klaim rekan penulis. Fitur dalam pengembangan.
                    </p>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
