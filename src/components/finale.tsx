const WORDS = ["I", "love", "you", "like", "all", "fire"] as const;

const LILIES = [
  { left: "8%", top: "18%", color: "pink", scale: 1.1, delay: "0s" },
  { left: "18%", top: "72%", color: "white", scale: 0.85, delay: "0.4s" },
  { left: "78%", top: "16%", color: "yellow", scale: 0.95, delay: "0.8s" },
  { left: "88%", top: "68%", color: "purple", scale: 1.15, delay: "0.2s" },
  { left: "42%", top: "8%", color: "pink", scale: 0.7, delay: "1s" },
  { left: "58%", top: "84%", color: "white", scale: 0.8, delay: "0.6s" },
  { left: "6%", top: "46%", color: "yellow", scale: 0.75, delay: "1.2s" },
  { left: "92%", top: "42%", color: "purple", scale: 0.72, delay: "0.3s" },
];

export function Finale() {
  return (
    <section id="cierre" className="finale" aria-label="I love you like all fire">
      {LILIES.map((lily) => (
        <div
          key={`${lily.left}-${lily.top}`}
          className="finale-lily"
          style={{ left: lily.left, top: lily.top, ["--scale" as string]: String(lily.scale), ["--delay" as string]: lily.delay }}
        >
          <div className="bob">
            <div className="sway">
              <div className="css-lily" data-color={lily.color}>
                <span className="petal" />
                <span className="petal" />
                <span className="petal" />
                <span className="petal" />
                <span className="petal" />
                <span className="petal" />
                <span className="heart" />
              </div>
            </div>
          </div>
        </div>
      ))}

      <p className="finale-line">
        {WORDS.map((word, index) => (
          <span key={word} className={word === "fire" ? "finale-word finale-fire" : "finale-word"} style={{ animationDelay: `${index * 0.18}s` }}>
            {word}
          </span>
        ))}
      </p>
    </section>
  );
}
