export type LilyColor = "pink" | "white" | "purple" | "yellow";

export type Stem = {
  id: string;
  left: number;
  top: number;
  scale: number;
  delay: number;
  color: LilyColor;
  photo?: string;
};

const COLORS: LilyColor[] = ["pink", "white", "purple", "yellow"];
const PHOTOS = [
  "/flowers/lily-pink.png",
  "/flowers/lily-white.png",
  "/flowers/lily-purple.png",
  "/flowers/lily-yellow.png",
];

function unit(index: number, salt: number) {
  const x = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function stem(prefix: string, index: number, count: number, salt: number, withPhoto: boolean): Stem {
  const t = index / count;
  const wave = Math.sin(t * Math.PI * 2.4 + salt) * 22;
  const color = COLORS[Math.floor(unit(index, salt + 3) * COLORS.length)] ?? "pink";
  return {
    id: `${prefix}-${index}`,
    left: 8 + wave + unit(index, salt + 1) * 18 + (prefix === "css" ? 12 : 0),
    top: 4 + t * 88,
    scale: 0.62 + unit(index, salt + 2) * 0.55,
    delay: unit(index, salt + 4) * 2.4,
    color,
    photo: withPhoto ? PHOTOS[COLORS.indexOf(color)] : undefined,
  };
}

export const PHOTO_LILIES: Stem[] = Array.from({ length: 28 }, (_, i) => stem("photo", i, 28, 1.2, true));
export const CSS_LILIES: Stem[] = Array.from({ length: 16 }, (_, i) => stem("css", i, 16, 4.8, false));

export const PETALS = Array.from({ length: 36 }, (_, i) => ({
  id: `petal-${i}`,
  left: unit(i, 9) * 100,
  delay: unit(i, 2) * 8,
  duration: 8 + unit(i, 5) * 9,
  driftDur: 3.2 + unit(i, 11) * 2.4,
  sign: unit(i, 13) > 0.5 ? 1 : -1,
  color: COLORS[Math.floor(unit(i, 7) * COLORS.length)] ?? "pink",
  size: 12 + unit(i, 8) * 14,
}));

export const PHRASES = [
  "Bienvenida a nuestro camino, Hailey",
  "Cada paso contigo es un nuevo color en mi vida",
  "Gracias por hacer que cada día sea más bonito",
  "Un año lleno de momentos que atesoro",
  "Eres la persona más especial que he conocido",
  "Sigue caminando. Aún hay más por descubrir",
];

export const MOMENTS = Array.from({ length: 27 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { src: `/photos/photo${n}.jpg`, alt: `Momento ${i + 1}` };
});

export type EffectState = {
  sway: number;
  lift: number;
  wind: number;
  photoLilies: boolean;
  cssLilies: boolean;
  petals: boolean;
  petalCount: number;
  drift: number;
  bloom: boolean;
  glow: boolean;
};

export const DEFAULT_EFFECTS: EffectState = {
  sway: 10,
  lift: 14,
  wind: 1,
  photoLilies: true,
  cssLilies: true,
  petals: true,
  petalCount: 28,
  drift: 42,
  bloom: true,
  glow: true,
};
