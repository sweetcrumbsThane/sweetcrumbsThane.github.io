import { useMemo, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Cake } from "../data/cakes";
import { categories } from "../data/categories";

export default function CakeGallery({ cakes }: { cakes: Cake[] }) {
  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const filtered = useMemo(
    () => active === "all" ? cakes : cakes.filter((cake) => cake.categorySlug === active),
    [active, cakes]
  );
  const current = lightbox === null ? null : filtered[lightbox];

  function move(direction: number) {
    if (lightbox === null || filtered.length === 0) return;
    setLightbox((lightbox + direction + filtered.length) % filtered.length);
  }

  return (
    <>
      <div className="filter-row" aria-label="Filter cakes">
        {categories.map((category) => (
          <button key={category.slug} className={`filter-chip ${active === category.slug ? "active" : ""}`}
            onClick={() => { setActive(category.slug); setLightbox(null); }}>
            {category.name}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {filtered.map((cake, index) => (
          <article className="cake-card" key={cake.slug}>
            <button className="w-full text-left" onClick={() => setLightbox(index)} aria-label={`View ${cake.name} photograph`}>
              <div className="image-frame aspect-[4/5]">
                <img src={cake.image} alt={cake.name} loading="lazy" />
              </div>
              <div className="card-meta">
                <div><div className="card-category">{cake.category}</div><h3>{cake.name}</h3></div>
                <span className="card-arrow">↗</span>
              </div>
            </button>
            <a className="text-link mt-3" href={`/cake/${cake.slug}`}>Discover cake <span>↗</span></a>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <p>No cakes in this category yet. Please check back soon.</p>}
      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.name} onClick={() => setLightbox(null)}>
          <button aria-label="Close image" onClick={() => setLightbox(null)}><X /></button>
          <button aria-label="Previous image" className="!left-5 !right-auto" onClick={(e) => { e.stopPropagation(); move(-1); }}><ChevronLeft /></button>
          <img src={current.image} alt={current.name} onClick={(e) => e.stopPropagation()} />
          <button aria-label="Next image" className="!right-5" onClick={(e) => { e.stopPropagation(); move(1); }}><ChevronRight /></button>
          <p className="absolute bottom-5 text-white text-sm">{current.name}</p>
        </div>
      )}
    </>
  );
}