"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { categories, filterPlaces, places } from "@/lib/catalog.js";
import {
  getFavoritesSnapshot,
  subscribeFavorites,
  toggleFavoriteId,
  writeFavorites,
} from "@/lib/favorites.js";

type Place = {
  id: string;
  title: string;
  location: string;
  category: string;
  description: string;
  image: string | null;
  label: string;
  tone: string;
  source: string;
  photoSource: string | null;
  photoCredit: string | null;
};

type IconName = "search" | "pin" | "arrow" | "heart" | "close" | "spark" | "menu";

function Icon({ name, size = 19 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "search") return <svg {...common}><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>;
  if (name === "pin") return <svg {...common}><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></svg>;
  if (name === "arrow") return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
  if (name === "heart") return <svg {...common}><path d="M20.8 8.8c0 5.2-8.8 10.2-8.8 10.2S3.2 14 3.2 8.8A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.8 2.4Z" /></svg>;
  if (name === "close") return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  if (name === "spark") return <svg {...common}><path d="m12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></svg>;
  return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
}

const allPlaces = places as Place[];

const EMPTY_FAVORITES: string[] = [];
const getServerFavorites = () => EMPTY_FAVORITES;

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  const modalRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const subscribeFavoritesChanged = useCallback(
    (onStoreChange: () => void) => subscribeFavorites(onStoreChange),
    [],
  );
  const getFavorites = useCallback(
    () => getFavoritesSnapshot(window.sessionStorage),
    [],
  );
  const saved = useSyncExternalStore(
    subscribeFavoritesChanged,
    getFavorites,
    getServerFavorites,
  );

  useEffect(() => {
    if (!selectedPlace) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedPlace(null);
        return;
      }
      if (event.key !== "Tab" || !modalRef.current) return;

      const focusable = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [selectedPlace]);

  const filteredPlaces = useMemo(
    () => filterPlaces(allPlaces, query, category) as Place[],
    [query, category],
  );

  function toggleSaved(id: string) {
    const current = getFavoritesSnapshot(window.sessionStorage);
    writeFavorites(toggleFavoriteId(current, id), window.sessionStorage);
  }

  return (
    <main>
      <header className="site-header">
        <div className="nav-inner page-width">
          <a className="brand" href="#atas" aria-label="Jelajah Garut, beranda">
            <span className="brand-mark"><Icon name="spark" size={19} /></span>
            <span>jelajah<span className="brand-accent">garut</span></span>
          </a>
          <nav className="desktop-nav" aria-label="Navigasi utama">
            <a href="#koleksi">Temukan tempat</a>
            <a href="#cerita">Cerita lokal</a>
            <a href="#tentang">Tentang kami</a>
          </nav>
          <a className="nav-cta" href="#koleksi">Mulai jelajah <Icon name="arrow" size={16} /></a>
        </div>
      </header>

      <section className="hero page-width" id="atas">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> JAWA BARAT, INDONESIA</p>
          <h1>Jalan pelan,<br /><em>nikmati Garut.</em></h1>
          <p className="hero-description">Dari udara sejuk kaki gunung sampai rasa manis dari dapur warga. Temukan sisi Garut yang ingin kamu bawa pulang.</p>
          <div className="hero-actions flex items-center">
            <a className="button button-dark" href="#koleksi">Jelajahi pilihan <Icon name="arrow" size={17} /></a>
            <span className="hero-note"><span className="note-star">✳</span> Kurasi kecil, rasa besar</span>
          </div>
          <div className="hero-meta">
            <span><strong>{String(allPlaces.length).padStart(2, "0")}</strong> pilihan perjalanan</span>
            <span className="meta-divider" />
            <span><strong>{categories.length - 1}</strong> kategori</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Pemandangan alam untuk perjalanan ke Garut">
          <div className="hero-photo" role="img" aria-label="Pemandangan danau pegunungan" />
          <div className="hero-photo-shade" />
          <div className="hero-stamp"><span>03°</span><small>PERJALANAN<br />DIMULAI DI SINI</small></div>
          <div className="hero-caption"><span className="caption-line" />
            <div><strong>Tanah Pasundan</strong><small>Di antara gunung dan laut selatan</small></div>
          </div>
          <div className="hero-floating-card"><span className="floating-icon"><Icon name="pin" size={18} /></span><span><strong>Garut, Jawa Barat</strong><small>Tempat pulang yang baru</small></span></div>
        </div>
      </section>

      <section className="intro-strip page-width" id="cerita">
        <p className="intro-label"><Icon name="spark" size={16} /> CATATAN PERJALANAN</p>
        <p className="intro-copy">Tak perlu buru-buru. Dari pantai, kawah, dan air terjun hingga jajanan khas Garut—pilih satu cerita, lalu cek sumber resminya sebelum berangkat.</p>
        <a href="#koleksi" className="text-link">Lihat kurasi <Icon name="arrow" size={16} /></a>
      </section>

      <section className="collection-section" id="koleksi">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-number">01</span> WISATA & KULINER GARUT</p>
              <h2>Garut punya <em>banyak cerita.</em></h2>
            </div>
            <p className="section-description">Pantai, pegunungan, situs budaya, air terjun,<br />dan makanan khas—dengan tautan data resmi.</p>
          </div>

          <div className="discovery-bar">
            <div className="category-list" role="group" aria-label="Filter kategori">
              {categories.map((item) => (
                <button key={item} type="button" className={`category-pill ${category === item ? "is-active" : ""}`} onClick={() => setCategory(item)} aria-pressed={category === item}>
                  {item === "Semua" ? "Semua cerita" : item}
                </button>
              ))}
            </div>
            <label className="search-box">
              <Icon name="search" size={18} />
              <span className="sr-only">Cari nama atau lokasi</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari tempat atau rasa..." />
              {query && <button type="button" className="clear-search" onClick={() => setQuery("")} aria-label="Hapus pencarian"><Icon name="close" size={15} /></button>}
            </label>
          </div>

          <div className="results-caption" aria-live="polite">
            <span>{filteredPlaces.length} cerita untuk dijelajahi</span>
            {saved.length > 0 && <span className="saved-count"><Icon name="heart" size={14} /> {saved.length} tersimpan</span>}
          </div>

          {filteredPlaces.length > 0 ? (
            <div className="place-grid">
              {filteredPlaces.map((place, index) => {
                const isSaved = saved.includes(place.id);
                return (
                  <article className="place-card" key={place.id} style={{ animationDelay: `${index * 65}ms` }}>
                    <button type="button" className={`place-image tone-${place.tone}`} style={{ backgroundImage: place.image ? `linear-gradient(180deg,rgba(15,24,19,.02) 35%,rgba(15,24,19,.34) 100%),url("${place.image}")` : "linear-gradient(180deg,rgba(15,24,19,.02) 35%,rgba(15,24,19,.34) 100%)" }} onClick={() => setSelectedPlace(place)} aria-label={`Lihat detail ${place.title}`}>
                      <span className="image-label"><span className="label-dot" />{place.label}</span>
                      <span className="image-category">{place.category}</span>
                    </button>
                    <button type="button" className={`save-button ${isSaved ? "is-saved" : ""}`} onClick={() => toggleSaved(place.id)} aria-label={isSaved ? `Hapus ${place.title} dari tersimpan` : `Simpan ${place.title}`} aria-pressed={isSaved}>
                      <Icon name="heart" size={19} />
                    </button>
                    <div className="place-info">
                      <div className="place-title-row">
                        <h3>{place.title}</h3>
                        <span className="place-category-dot" />
                      </div>
                      <p className="place-location"><Icon name="pin" size={14} /> {place.location}, Garut</p>
                      <p className="place-description">{place.description}</p>
                      <button type="button" className="detail-link" onClick={() => setSelectedPlace(place)}>Baca cerita <Icon name="arrow" size={16} /></button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-state"><span className="empty-icon"><Icon name="search" size={22} /></span><h3>Belum ada cerita yang cocok.</h3><p>Coba kata pencarian atau kategori lain.</p><button type="button" className="text-link" onClick={() => { setQuery(""); setCategory("Semua"); }}>Lihat semua pilihan <Icon name="arrow" size={16} /></button></div>
          )}

          <div className="guide-banner" id="tentang">
            <div className="guide-mark"><Icon name="spark" size={24} /></div>
            <div className="guide-copy"><p className="eyebrow">SEBELUM BERANGKAT</p><h3>Perjalanan baik dimulai dari rasa hormat.</h3><p>Jaga kebersihan, dukung usaha lokal, dan cek kembali jam buka serta kondisi tempat melalui sumber resmi.</p></div></div>
        </div>
      </section>

      <footer className="site-footer page-width">
        <a className="brand footer-brand" href="#atas"><span className="brand-mark"><Icon name="spark" size={17} /></span><span>jelajah<span className="brand-accent">garut</span></span></a>
        <p>Proyek mandiri Pemrograman Web · Modul 9</p>
        <a href="#atas" className="back-top">Kembali ke atas ↑</a>
      </footer>

      {selectedPlace && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedPlace(null); }}>
          <section ref={modalRef} className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button ref={closeButtonRef} type="button" className="modal-close" onClick={() => setSelectedPlace(null)} aria-label="Tutup detail"><Icon name="close" size={20} /></button>
            <div
              className={`modal-image ${selectedPlace.image ? "" : `tone-${selectedPlace.tone}`}`}
              style={selectedPlace.image ? { backgroundImage: `url("${selectedPlace.image}")` } : undefined}
              role="img"
              aria-label={selectedPlace.image ? `Foto ilustratif ${selectedPlace.title}` : `Foto belum tersedia untuk ${selectedPlace.title}`}
            >
              {!selectedPlace.image && (
                <span className="modal-placeholder">
                  Foto belum tersedia
                  <small>{selectedPlace.label}</small>
                </span>
              )}
            </div>
            <div className="modal-content">
              <p className="eyebrow"><span className="eyebrow-number">{selectedPlace.category}</span> GARUT, JAWA BARAT</p>
              <h2 id="modal-title">{selectedPlace.title}</h2>
              <p className="place-location"><Icon name="pin" size={15} /> {selectedPlace.location}, Garut</p>
              <p>{selectedPlace.description}</p>
              <div className="modal-sources">
                {selectedPlace.photoCredit && <p className="modal-credit">{selectedPlace.photoCredit}</p>}
                <a href={selectedPlace.source} target="_blank" rel="noreferrer" className="modal-source">
                  Sumber resmi <Icon name="arrow" size={13} />
                </a>
              </div>
              <p className="modal-note">Foto bersifat ilustratif. Pastikan informasi kunjungan terbaru melalui pengelola atau kanal resmi setempat.</p>
              <button type="button" className={`button button-dark ${saved.includes(selectedPlace.id) ? "is-saved" : ""}`} onClick={() => toggleSaved(selectedPlace.id)}>{saved.includes(selectedPlace.id) ? "Hapus dari tersimpan" : "Simpan untuk nanti"} <Icon name="heart" size={17} /></button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
