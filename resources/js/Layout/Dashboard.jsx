import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";

export default function Dashboard() {
    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />
            <div className="replika-page-header">
                <div className="replika-page-title-badge">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect
                            x="1"
                            y="1"
                            width="6"
                            height="6"
                            rx="1.5"
                            fill="#3361ff"
                        />
                        <rect
                            x="9"
                            y="1"
                            width="6"
                            height="6"
                            rx="1.5"
                            fill="#3361ff"
                            opacity="0.4"
                        />
                        <rect
                            x="1"
                            y="9"
                            width="6"
                            height="6"
                            rx="1.5"
                            fill="#3361ff"
                            opacity="0.4"
                        />
                        <rect
                            x="9"
                            y="9"
                            width="6"
                            height="6"
                            rx="1.5"
                            fill="#3361ff"
                            opacity="0.4"
                        />
                    </svg>
                    <span>Dashboard</span>
                </div>
            </div>

            <div className="replika-dashboard-content">
                {/* KPI Cards */}
                <div className="replika-kpi-row">
                    <KpiCard
                        label="Total Artikel"
                        value="—"
                        trend="up"
                        trendColor="#009966"
                        trendBg="#d0fae5"
                    />
                    <KpiCard
                        label="Total Buku"
                        value="—"
                        trend="down"
                        trendColor="#f54900"
                        trendBg="#ffedd4"
                    />
                    <KpiCard
                        label="Total HKI"
                        value="—"
                        trend="up"
                        trendColor="#155dfc"
                        trendBg="#dbeafe"
                    />
                </div>

                {/* Chart placeholder */}
                <div className="replika-chart-card">
                    <div className="replika-chart-card__header">
                        <div>
                            <p className="replika-chart-card__title">
                                Tren Publikasi
                            </p>
                            <p className="replika-chart-card__subtitle">
                                Data akan tersedia setelah publikasi masuk
                            </p>
                        </div>
                        <select className="replika-chart-card__filter">
                            <option>2026</option>
                            <option>2025</option>
                        </select>
                    </div>
                    <div className="replika-chart-card__body">
                        <p className="replika-chart-placeholder">
                            Grafik akan ditampilkan di sini
                        </p>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function KpiCard({ label, value, trend, trendColor, trendBg }) {
    return (
        <div className="replika-kpi-card">
            <div className="replika-kpi-card__top">
                <span className="replika-kpi-card__label">{label}</span>
                <span
                    className="replika-kpi-card__trend-badge"
                    style={{ background: trendBg, color: trendColor }}
                >
                    {trend === "up" ? (
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                        >
                            <path
                                d="M2 10 L7 4 L12 10"
                                stroke={trendColor}
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    ) : (
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                        >
                            <path
                                d="M2 4 L7 10 L12 4"
                                stroke={trendColor}
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    )}
                </span>
            </div>
            <span className="replika-kpi-card__value">{value}</span>
            <span className="replika-kpi-card__sublabel">publikasi</span>
        </div>
    );
}
