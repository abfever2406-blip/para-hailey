import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { MOMENTS } from "@/lib/field";

const PAGE_SIZE = 4;

export function Album() {
  const pages = useMemo(() => {
    const leaves = [];
    for (let i = 0; i < MOMENTS.length; i += PAGE_SIZE) {
      leaves.push(MOMENTS.slice(i, i + PAGE_SIZE).map((photo, offset) => ({ photo, index: i + offset })));
    }
    return leaves;
  }, []);

  const [page, setPage] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const leaf = pages[page] ?? [];

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % MOMENTS.length));
      if (event.key === "ArrowLeft")
        setOpen((i) => (i === null ? i : (i - 1 + MOMENTS.length) % MOMENTS.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = open === null ? null : MOMENTS[open];

  return (
    <section id="album" className="album-stage px-4 py-20 text-ink">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm tracking-[0.18em] text-rose uppercase">Álbum</p>
        <h2 className="mt-2 text-4xl md:text-5xl">Nuestros momentos</h2>
        <p className="mt-3 max-w-xl text-muted">Cada hoja guarda cuatro fotos. Pasa la página o toca una para verla de cerca.</p>

        <div className="album-book mt-8">
          <button
            type="button"
            className="album-turn"
            onClick={() => setPage((n) => n - 1)}
            disabled={page === 0}
            aria-label="Hoja anterior"
          >
            <ChevronLeft className="size-5" />
          </button>

          <article key={page} className="album-leaf" aria-label={`Hoja ${page + 1}`}>
            <div className="album-grid">
              {Array.from({ length: PAGE_SIZE }, (_, slot) => {
                const item = leaf[slot];
                if (!item) return <div key={`empty-${slot}`} className="photo-empty" aria-hidden="true" />;
                return (
                  <button key={item.photo.src} type="button" onClick={() => setOpen(item.index)} className="photo-print text-left">
                    <img src={item.photo.src} alt={item.photo.alt} className="w-full object-cover" loading="lazy" />
                    <span className="photo-caption">{item.photo.alt}</span>
                  </button>
                );
              })}
            </div>
            <p className="photo-caption mt-4">
              Hoja {page + 1} de {pages.length}
            </p>
          </article>

          <button
            type="button"
            className="album-turn"
            onClick={() => setPage((n) => n + 1)}
            disabled={page === pages.length - 1}
            aria-label="Hoja siguiente"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      {current && open !== null ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-night/90 p-4" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-cream text-ink"
            onClick={() => setOpen(null)}
            aria-label="Cerrar foto"
          >
            <X className="size-5" />
          </button>
          <button
            type="button"
            className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-cream text-ink"
            onClick={() => setOpen((open - 1 + MOMENTS.length) % MOMENTS.length)}
            aria-label="Foto anterior"
          >
            <ChevronLeft className="size-5" />
          </button>
          <img src={current.src} alt={current.alt} className="max-h-[82svh] max-w-[82vw] rounded-[var(--radius-card)] object-contain" />
          <button
            type="button"
            className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-cream text-ink"
            onClick={() => setOpen((open + 1) % MOMENTS.length)}
            aria-label="Foto siguiente"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
