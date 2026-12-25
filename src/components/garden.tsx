import { useEffect, useRef, useState } from "react";
import { CSS_LILIES, PETALS, PHRASES, PHOTO_LILIES, type EffectState, type Stem } from "@/lib/field";

export function Garden({ effects }: { effects: EffectState }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [phrase, setPhrase] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const seen = Math.min(Math.max(-el.getBoundingClientRect().top, 0), Math.max(total, 1));
      const progress = total > 0 ? seen / total : 0;
      setPhrase(Math.min(PHRASES.length - 1, Math.floor(progress * PHRASES.length)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={sectionRef} id="camino" className="relative h-[280vh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-blush">
        <div
          className="garden relative h-full"
          data-bloom={effects.bloom ? "true" : "false"}
          data-glow={effects.glow ? "true" : "false"}
          style={{
            ["--sway" as string]: String(effects.sway),
            ["--lift" as string]: `${effects.lift}px`,
            ["--wind" as string]: String(effects.wind),
          }}
        >
          <img
            src="/flowers/cherry-tree.jpg"
            alt="Árbol de cerezo"
            className="cherry-tree pointer-events-none absolute right-0 bottom-0 h-[72%] w-[min(42rem,78vw)] max-w-none object-cover object-[64%_42%] md:h-[94%] md:w-[min(50rem,52vw)]"
          />

          {effects.photoLilies
            ? PHOTO_LILIES.map((stem) => <Lily key={stem.id} stem={stem} kind="photo" />)
            : null}
          {effects.cssLilies
            ? CSS_LILIES.map((stem) => <Lily key={stem.id} stem={stem} kind="css" />)
            : null}
          {effects.petals
            ? PETALS.slice(0, effects.petalCount).map((petal) => (
                <span
                  key={petal.id}
                  className="petal-fall"
                  data-color={petal.color}
                  suppressHydrationWarning
                  style={{
                    left: `${petal.left}%`,
                    width: petal.size,
                    height: petal.size * 1.45,
                    animationDuration: `calc(${petal.duration}s / var(--wind))`,
                    animationDelay: `${petal.delay}s`,
                  }}
                >
                  <span
                    className="petal-leaf"
                    suppressHydrationWarning
                    style={{
                      ["--drift" as string]: `${petal.sign * effects.drift}px`,
                      animationDuration: `calc(${petal.driftDur}s / var(--wind))`,
                      animationDelay: `${petal.delay * 0.3}s`,
                    }}
                  />
                </span>
              ))
            : null}

          <div className="pointer-events-none absolute inset-x-0 top-[18%] z-10 flex justify-center px-6 md:top-[24%] md:justify-start md:pr-[28rem] md:pl-12">
            <p
              key={phrase}
              className="phrase-line max-w-xl text-center font-display text-3xl leading-tight text-rose-deep italic md:text-5xl"
            >
              {PHRASES[phrase]}
            </p>
          </div>

          <p className="absolute bottom-6 left-6 text-sm text-muted">Desliza para recorrer el campo</p>
        </div>
      </div>
    </section>
  );
}

function Lily({ stem, kind }: { stem: Stem; kind: "photo" | "css" }) {
  return (
    <div
      className="stem"
      suppressHydrationWarning
      style={{
        left: `${stem.left}%`,
        top: `${stem.top}%`,
        ["--scale" as string]: String(stem.scale),
        ["--delay" as string]: `${stem.delay}s`,
      }}
    >
      <div className="bob">
        <div className="sway">
          {kind === "photo" ? (
            <img src={stem.photo} alt="" className="photo-lily" />
          ) : (
            <div className="css-lily" data-color={stem.color}>
              <span className="petal" />
              <span className="petal" />
              <span className="petal" />
              <span className="petal" />
              <span className="petal" />
              <span className="petal" />
              <span className="heart" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
