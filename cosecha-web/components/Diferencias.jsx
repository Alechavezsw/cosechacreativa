const items = [
  'Nos adaptamos a los cambios y buscamos nuevas formas de generar oportunidades para tu negocio.',
  'Cada proyecto lo desarrollamos como equipo, enfocándonos en resultados que impulsen tu crecimiento.',
  'Te ayudamos a avanzar hacia tus objetivos con estrategias claras y medibles.',
  'Nos tomamos el tiempo para entender las necesidades específicas de tu negocio.',
]

export default function Diferencias() {
  return (
    <section id="nosotros" className="section-padding bg-bg-card">
      <div className="page-container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-label text-primary mb-4">Lo que nos hace diferentes</p>
          <h2 className="text-display text-3xl md:text-4xl text-text leading-tight mb-6">
            En Cosecha Creativa, somos un equipo que trabaja en conjunto para ofrecerte soluciones efectivas.
          </h2>
          <p className="text-text-muted text-lg">
            Nuestra fuerza está en la colaboración y el uso de tecnología para mejorar tu presencia digital.
          </p>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {items.map((text, i) => (
            <li
              key={i}
              className="flex gap-4 p-6 rounded-2xl bg-bg border border-border hover:border-primary/20 transition-colors"
            >
              <span className="text-primary font-display font-bold shrink-0">0{i + 1}</span>
              <p className="text-text-muted leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
