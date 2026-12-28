import { useEffect, useRef } from "react";

export default function SearchModal({ open, onClose }) {
    const inputRef = useRef(null);

    useEffect(() => {
        if (open) {
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    }, [open]);

    useEffect(() => {
        const handler = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [onClose]);

    if (!open) return null;

    return (
        <div className="replika-search-overlay" onClick={onClose}>
            <div
                className="replika-search-modal"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label="Pencarian"
            >
                <div className="replika-search-modal__bar">
                    <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                        <circle cx="6.5" cy="6.5" r="5" stroke="#94a3b8" strokeWidth="1.5" />
                        <path d="M10.5 10.5L14 14" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Cari publikasi ilmiah ..."
                        className="replika-search-modal__input"
                    />
                    <button
                        className="replika-search-modal__esc"
                        onClick={onClose}
                        type="button"
                        aria-label="Tutup"
                    >
                        Esc
                    </button>
                </div>
                <div className="replika-search-modal__hint">
                    Ketik untuk mencari artikel, buku, atau HKI.
                </div>
            </div>
        </div>
    );
}
