export function Letter() {
  return (
    <section id="carta" className="bg-blush px-5 py-20">
      <article className="relative mx-auto max-w-2xl rounded-[var(--radius-card)] border border-rose/15 bg-paper px-8 py-10 text-ink shadow-lg md:px-14">
        <span className="absolute top-0 bottom-0 left-10 hidden w-px bg-rose/30 md:block" aria-hidden="true" />
        <p className="text-sm tracking-[0.18em] text-rose uppercase">Carta</p>
        <h2 className="mt-2 text-4xl">Para ti, Hailey</h2>
        <div className="mt-6 space-y-4 font-display text-lg leading-relaxed">
          <p>Hailey,</p>
          <p>
            No sé por dónde empezar a decirte todo lo que siento. Este año ha sido uno de los más
            especiales de mi vida, y todo es gracias a ti.
          </p>
          <p>
            Desde el momento en que te conocí, mi mundo se llenó de color, de risas y de momentos que
            no quiero olvidar. Cada foto de este álbum es un recuerdo que guardo: sonrisas, aventuras
            y la simple felicidad de estar juntos.
          </p>
          <p>
            Estoy agradecido de tenerte en mi vida, y de haberte conocido hace un año. Has sido luz,
            calma y la mejor parte de mis días.
          </p>
          <p>
            Gracias por ser tú. Ojalá este camino de lirios te haga sonreír tanto como tú me haces
            sonreír a mí.
          </p>
          <p>Con todo mi cariño. Para siempre.</p>
        </div>
      </article>
    </section>
  );
}
