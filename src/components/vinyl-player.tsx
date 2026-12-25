import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function VinylPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <section id="cancion" className="bg-night px-5 py-20 text-cream">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="text-sm tracking-[0.18em] text-blush uppercase">Nuestra canción</p>
        <h2 className="mt-2 text-4xl md:text-5xl">Midnight City</h2>
        <p className="mt-2 text-blush/80">M83</p>

        <div className="deck mt-10" aria-hidden="true">
          <div className={`vinyl ${playing ? "is-on" : ""}`}>
            <div className="vinyl-label">M83</div>
          </div>
          <div className="spindle" />
          <div className={`arm ${playing ? "is-on" : ""}`}>
            <span className="arm-head" />
          </div>
        </div>

        <button
          type="button"
          onClick={toggle}
          className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-rose px-6 text-cream"
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          {playing ? "Pausar" : "Reproducir"}
        </button>
        <audio
          ref={audioRef}
          src="/audio/nuestra-cancion.mp3"
          preload="none"
          onEnded={() => setPlaying(false)}
        />
      </div>
    </section>
  );
}
