import { SlidersHorizontal, X } from "lucide-react";
import { DEFAULT_EFFECTS, type EffectState } from "@/lib/field";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  value: EffectState;
  onChange: (next: EffectState) => void;
};

const TOGGLES: { key: keyof EffectState; label: string }[] = [
  { key: "photoLilies", label: "Lirios pintados" },
  { key: "cssLilies", label: "Lirios en vivo" },
  { key: "bloom", label: "Florecer" },
  { key: "glow", label: "Brillo" },
];

export function EffectsLab({ open, onOpenChange, value, onChange }: Props) {
  return (
    <div className="fixed right-3 bottom-3 z-40 w-[min(22rem,calc(100vw-1.5rem))]">
      {open ? (
        <section className="rounded-[var(--radius-card)] border border-rose/20 bg-cream/95 p-4 text-ink shadow-xl backdrop-blur-md">
          <header className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-lg leading-none">Explorar efectos</p>
              <p className="mt-1 text-sm text-muted">Mueve el campo mientras miras el camino.</p>
            </div>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full bg-blush text-ink"
              onClick={() => onOpenChange(false)}
              aria-label="Cerrar panel de efectos"
            >
              <X className="size-5" />
            </button>
          </header>

          <Slider
            label="Balanceo"
            min={0}
            max={22}
            step={1}
            value={value.sway}
            onChange={(sway) => onChange({ ...value, sway })}
          />
          <Slider
            label="Flotación"
            min={0}
            max={28}
            step={1}
            value={value.lift}
            onChange={(lift) => onChange({ ...value, lift })}
          />
          <Slider
            label="Viento"
            min={0.4}
            max={2.2}
            step={0.1}
            value={value.wind}
            onChange={(wind) => onChange({ ...value, wind })}
          />
          <Slider
            label="Pétalos"
            min={0}
            max={36}
            step={1}
            value={value.petals ? value.petalCount : 0}
            onChange={(count) => onChange({ ...value, petals: count > 0, petalCount: count })}
          />
          <Slider
            label="Deriva"
            min={0}
            max={90}
            step={2}
            value={value.drift}
            onChange={(drift) => onChange({ ...value, drift })}
          />

          <div className="mt-3 grid grid-cols-2 gap-2">
            {TOGGLES.map((item) => {
              const on = Boolean(value[item.key]);
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onChange({ ...value, [item.key]: !on })}
                  className={
                    "min-h-11 rounded-full px-3 text-sm " +
                    (on ? "bg-rose text-cream" : "bg-blush text-ink")
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="mt-3 min-h-11 w-full rounded-full border border-rose/30 text-sm text-rose-deep"
            onClick={() => onChange(DEFAULT_EFFECTS)}
          >
            Restaurar
          </button>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          className="ml-auto flex min-h-12 items-center gap-2 rounded-full bg-rose px-4 text-cream shadow-lg"
        >
          <SlidersHorizontal className="size-4" />
          Efectos
        </button>
      )}
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="mt-3 block text-sm">
      <span className="mb-1 flex justify-between text-muted">
        {label}
        <span className="text-ink">{Number(value.toFixed(1))}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-rose"
      />
    </label>
  );
}
