import { useState } from "react";
import { Head, useForm, usePage, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layout/AuthenticatedLayout";

/* ─── Icons ─────────────────────────────────────────────────────────────── */
function IconPlus() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}
function IconEdit() {
    return (
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
            <path d="M10.5 2.5l2 2-8 8H2.5v-2l8-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
function IconTrash() {
    return (
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
            <path d="M2 4h11M5 4V2.5h5V4M6 7v4M9 7v4M3 4l1 9h7l1-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
function IconX() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
    );
}
function IconTag() {
    return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M2 2h6l8 8-6 6-8-8V2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="5.5" cy="5.5" r="1" fill="currentColor" />
        </svg>
    );
}

/* ─── Status badge ───────────────────────────────────────────────────────── */
function StatusBadge({ aktif }) {
    return (
        <span className={`dm-badge dm-badge--${aktif ? "aktif" : "nonaktif"}`}>
            <span className="dm-badge__dot" />
            {aktif ? "Aktif" : "Nonaktif"}
        </span>
    );
}

/* ─── Kategori badge ─────────────────────────────────────────────────────── */
const KATEGORI_META = {
    artikel: { label: "Artikel",  cls: "dm-badge--artikel" },
    buku:    { label: "Buku",     cls: "dm-badge--buku" },
    hki:     { label: "HKI",      cls: "dm-badge--hki" },
};
function KategoriBadge({ kategori }) {
    const meta = KATEGORI_META[kategori] ?? { label: kategori, cls: "" };
    return <span className={`dm-badge dm-badge--kategori ${meta.cls}`}>{meta.label}</span>;
}

/* ─── Modal ──────────────────────────────────────────────────────────────── */
function Modal({ open, title, onClose, children }) {
    if (!open) return null;
    return (
        <div className="dm-modal-wrap" role="dialog" aria-modal="true" aria-label={title}>
            <div className="dm-modal-backdrop" onClick={onClose} />
            <div className="dm-modal">
                <div className="dm-modal__head">
                    <span className="dm-modal__title">{title}</span>
                    <button className="dm-modal__close" onClick={onClose} aria-label="Tutup">
                        <IconX />
                    </button>
                </div>
                <div className="dm-modal__body">{children}</div>
            </div>
        </div>
    );
}

/* ─── Form field ─────────────────────────────────────────────────────────── */
function Field({ label, error, children }) {
    return (
        <div className="dm-field">
            <label className="dm-field__label">{label}</label>
            {children}
            {error && <p className="dm-field__error">{error}</p>}
        </div>
    );
}

/* ─── Empty state ────────────────────────────────────────────────────────── */
function EmptyState({ onAdd }) {
    return (
        <div className="dm-empty">
            <div className="dm-empty__icon">
                <IconTag />
            </div>
            <p className="dm-empty__text">Belum ada jenis publikasi.</p>
            <p className="dm-empty__sub">Tambahkan jenis pertama untuk mulai mengelola katalog.</p>
            <button className="dm-btn dm-btn--primary" onClick={onAdd}>
                <IconPlus /> Tambah Jenis
            </button>
        </div>
    );
}

/* ─── Mobile card item ───────────────────────────────────────────────────── */
function MobileCard({ item, index, onEdit, onDelete }) {
    return (
        <div className="dm-card">
            <div className="dm-card__top">
                <div className="dm-card__badges">
                    <KategoriBadge kategori={item.kategori} />
                    <StatusBadge aktif={item.aktif} />
                </div>
                <div className="dm-card__actions">
                    <button className="dm-action-btn dm-action-btn--edit" onClick={() => onEdit(item)} aria-label="Edit">
                        <IconEdit />
                    </button>
                    <button className="dm-action-btn dm-action-btn--delete" onClick={() => onDelete(item)} aria-label="Hapus">
                        <IconTrash />
                    </button>
                </div>
            </div>
            <p className="dm-card__name">{item.nama}</p>
            {item.deskripsi && (
                <p className="dm-card__desc">{item.deskripsi}</p>
            )}
        </div>
    );
}

/* ════════════════════════════════════════════════════════════════════════════
   TAB — JENIS PUBLIKASI
   ════════════════════════════════════════════════════════════════════════════ */
function TabJenis({ jenisPublikasi }) {
    const [modal, setModal] = useState(null); // null | 'tambah' | item-object
    const [confirmDelete, setConfirmDelete] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        nama: "", kategori: "artikel", deskripsi: "",
    });
    const editForm = useForm({ nama: "", kategori: "artikel", deskripsi: "", aktif: true });

    function openTambah() { reset(); setModal("tambah"); }
    function openEdit(item) {
        editForm.setData({
            nama: item.nama,
            kategori: item.kategori,
            deskripsi: item.deskripsi ?? "",
            aktif: item.aktif,
        });
        setModal(item);
    }
    function submitTambah(e) {
        e.preventDefault();
        post(route("admin.data-master.jenis.store"), {
            onSuccess: () => { reset(); setModal(null); },
        });
    }
    function submitEdit(e) {
        e.preventDefault();
        editForm.patch(route("admin.data-master.jenis.update", modal.id), {
            onSuccess: () => setModal(null),
        });
    }
    function handleDelete() {
        router.delete(route("admin.data-master.jenis.destroy", confirmDelete.id), {
            onSuccess: () => setConfirmDelete(null),
        });
    }

    const isEmpty = jenisPublikasi.length === 0;

    return (
        <>
            {/* Header bar */}
            {!isEmpty && (
                <div className="dm-toolbar">
                    <p className="dm-toolbar__count">
                        {jenisPublikasi.length} jenis publikasi terdaftar
                    </p>
                    <button className="dm-btn dm-btn--primary" onClick={openTambah}>
                        <IconPlus /> Tambah Jenis
                    </button>
                </div>
            )}

            {/* Empty state */}
            {isEmpty && <EmptyState onAdd={openTambah} />}

            {/* Desktop table */}
            {!isEmpty && (
                <div className="dm-table-wrap">
                    <table className="dm-table">
                        <thead>
                            <tr>
                                <th className="dm-th dm-th--no">No</th>
                                <th className="dm-th">Nama Jenis</th>
                                <th className="dm-th">Kategori</th>
                                <th className="dm-th dm-th--desc">Deskripsi</th>
                                <th className="dm-th">Status</th>
                                <th className="dm-th dm-th--aksi">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {jenisPublikasi.map((item, i) => (
                                <tr key={item.id} className="dm-tr">
                                    <td className="dm-td dm-td--no">{i + 1}</td>
                                    <td className="dm-td dm-td--name">{item.nama}</td>
                                    <td className="dm-td"><KategoriBadge kategori={item.kategori} /></td>
                                    <td className="dm-td dm-td--desc">{item.deskripsi ?? "—"}</td>
                                    <td className="dm-td"><StatusBadge aktif={item.aktif} /></td>
                                    <td className="dm-td dm-td--aksi">
                                        <div className="dm-actions">
                                            <button
                                                className="dm-action-btn dm-action-btn--edit"
                                                onClick={() => openEdit(item)}
                                                aria-label={`Edit ${item.nama}`}
                                            >
                                                <IconEdit />
                                            </button>
                                            <button
                                                className="dm-action-btn dm-action-btn--delete"
                                                onClick={() => setConfirmDelete(item)}
                                                aria-label={`Hapus ${item.nama}`}
                                            >
                                                <IconTrash />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Mobile cards */}
            {!isEmpty && (
                <div className="dm-cards">
                    {jenisPublikasi.map((item, i) => (
                        <MobileCard
                            key={item.id}
                            item={item}
                            index={i}
                            onEdit={openEdit}
                            onDelete={setConfirmDelete}
                        />
                    ))}
                </div>
            )}

            {/* Modal Tambah */}
            <Modal open={modal === "tambah"} title="Tambah Jenis Publikasi" onClose={() => setModal(null)}>
                <form onSubmit={submitTambah}>
                    <Field label="Nama Jenis *" error={errors.nama}>
                        <input
                            className="dm-input"
                            value={data.nama}
                            onChange={e => setData("nama", e.target.value)}
                            placeholder="cth. Jurnal Nasional Terakreditasi"
                            autoFocus
                        />
                    </Field>
                    <Field label="Kategori *" error={errors.kategori}>
                        <select className="dm-input" value={data.kategori} onChange={e => setData("kategori", e.target.value)}>
                            <option value="artikel">Artikel</option>
                            <option value="buku">Buku</option>
                            <option value="hki">HKI</option>
                        </select>
                    </Field>
                    <Field label="Deskripsi (opsional)" error={errors.deskripsi}>
                        <textarea
                            className="dm-input dm-input--textarea"
                            value={data.deskripsi}
                            onChange={e => setData("deskripsi", e.target.value)}
                            placeholder="Keterangan singkat tentang jenis ini..."
                        />
                    </Field>
                    <div className="dm-modal__footer">
                        <button type="button" className="dm-btn dm-btn--outline" onClick={() => setModal(null)}>Batal</button>
                        <button type="submit" className="dm-btn dm-btn--primary" disabled={processing}>
                            {processing ? "Menyimpan..." : "Simpan"}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Modal Edit */}
            <Modal open={!!(modal && modal !== "tambah")} title="Edit Jenis Publikasi" onClose={() => setModal(null)}>
                <form onSubmit={submitEdit}>
                    <Field label="Nama Jenis *" error={editForm.errors.nama}>
                        <input
                            className="dm-input"
                            value={editForm.data.nama}
                            onChange={e => editForm.setData("nama", e.target.value)}
                            autoFocus
                        />
                    </Field>
                    <Field label="Kategori *" error={editForm.errors.kategori}>
                        <select className="dm-input" value={editForm.data.kategori} onChange={e => editForm.setData("kategori", e.target.value)}>
                            <option value="artikel">Artikel</option>
                            <option value="buku">Buku</option>
                            <option value="hki">HKI</option>
                        </select>
                    </Field>
                    <Field label="Deskripsi (opsional)" error={editForm.errors.deskripsi}>
                        <textarea
                            className="dm-input dm-input--textarea"
                            value={editForm.data.deskripsi}
                            onChange={e => editForm.setData("deskripsi", e.target.value)}
                        />
                    </Field>
                    <Field label="Status" error={editForm.errors.aktif}>
                        <select className="dm-input" value={editForm.data.aktif ? "1" : "0"} onChange={e => editForm.setData("aktif", e.target.value === "1")}>
                            <option value="1">Aktif</option>
                            <option value="0">Nonaktif</option>
                        </select>
                    </Field>
                    <div className="dm-modal__footer">
                        <button type="button" className="dm-btn dm-btn--outline" onClick={() => setModal(null)}>Batal</button>
                        <button type="submit" className="dm-btn dm-btn--primary" disabled={editForm.processing}>
                            {editForm.processing ? "Menyimpan..." : "Perbarui"}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Modal Konfirmasi Hapus */}
            <Modal open={!!confirmDelete} title="Hapus Jenis Publikasi" onClose={() => setConfirmDelete(null)}>
                <p className="dm-confirm-text">
                    Yakin ingin menghapus <strong>{confirmDelete?.nama}</strong>?
                    Data yang sudah dihapus tidak bisa dikembalikan.
                </p>
                <div className="dm-modal__footer">
                    <button className="dm-btn dm-btn--outline" onClick={() => setConfirmDelete(null)}>Batal</button>
                    <button className="dm-btn dm-btn--danger" onClick={handleDelete}>Hapus</button>
                </div>
            </Modal>
        </>
    );
}

/* ════════════════════════════════════════════════════════════════════════════
   HALAMAN UTAMA
   ════════════════════════════════════════════════════════════════════════════ */
export default function DataMaster({ jenisPublikasi = [] }) {
    const { flash } = usePage().props;

    return (
        <AuthenticatedLayout>
            <Head title="Data Master" />

            {/* Flash message */}
            {flash?.success && (
                <div className="dm-flash dm-flash--success">{flash.success}</div>
            )}
            {flash?.error && (
                <div className="dm-flash dm-flash--error">{flash.error}</div>
            )}

            {/* Page header */}
            <div className="dm-page-header">
                <div className="dm-page-header__left">
                    <div className="dm-page-header__icon">
                        <IconTag />
                    </div>
                    <div>
                        <h1 className="dm-page-header__title">Data Master</h1>
                        <p className="dm-page-header__sub">Kelola jenis publikasi ilmiah Pendidikan Informatika</p>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="dm-content">
                <TabJenis jenisPublikasi={jenisPublikasi} />
            </div>
        </AuthenticatedLayout>
    );
}
