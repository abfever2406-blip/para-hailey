import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Album } from "@/components/album";
import { EffectsLab } from "@/components/effects-lab";
import { Garden } from "@/components/garden";
import { Finale } from "@/components/finale";
import { Letter } from "@/components/letter";
import { VinylPlayer } from "@/components/vinyl-player";
import { DEFAULT_EFFECTS, type EffectState } from "@/lib/field";

export const Route = createFileRoute("/")({ component: Home });

const LINKS = [
  { href: "#camino", label: "Camino" },
  { href: "#cancion", label: "Canción" },
  { href: "#album", label: "Álbum" },
  { href: "#carta", label: "Carta" },
];

function Home() {
  const [effects, setEffects] = useState<EffectState>(DEFAULT_EFFECTS);
  const [labOpen, setLabOpen] = useState(false);

  return (
    <main>
      <header className="fixed top-0 right-0 left-0 z-30 flex items-center justify-between gap-3 bg-cream/80 px-4 py-3 backdrop-blur-md">
        <p className="font-display text-lg text-rose-deep">Para Hailey</p>
        <nav className="flex gap-1 text-sm">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="rounded-full px-3 py-2 text-ink hover:bg-blush">
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <Garden effects={effects} />
      <VinylPlayer />
      <Album />
      <Letter />
      <Finale />

      <EffectsLab open={labOpen} onOpenChange={setLabOpen} value={effects} onChange={setEffects} />
    </main>
  );
}
