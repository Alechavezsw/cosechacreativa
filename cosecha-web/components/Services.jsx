const services = [
  {
    id: '01',
    title: 'Marketing Digital y Redes Sociales',
    desc: 'Planificamos y ejecutamos campañas de publicidad pagada en redes sociales y Google Ads, además de administrar tus perfiles sociales creando contenido relevante y atractivo para maximizar el alcance y la conversión.',
  },
  {
    id: '02',
    title: 'Diseño y Branding',
    desc: 'Creamos identidad visual completa, diseño de piezas gráficas para redes sociales, sitios web y materiales promocionales. Trabajamos en la creación de marcas desde su concepto hasta su completa implementación.',
  },
  {
    id: '03',
    title: 'Desarrollo y Sistemas',
    desc: 'Desarrollamos webs, landings, micrositios, aplicaciones web, móviles nativas e híbridas para iOS y Android, y sistemas informáticos completos. Creamos soluciones tecnológicas que automatizan procesos y optimizan la productividad.',
  },
  {
    id: '04',
    title: 'Inteligencia Artificial',
    desc: 'Implementamos soluciones de IA que automatizan tareas repetitivas, optimizan procesos y mejoran la toma de decisiones. Desarrollamos soluciones potenciadas con IA que mejoran la eficiencia y la experiencia del usuario.',
  },
  {
    id: '05',
    title: 'SEO',
    desc: 'Mejoramos el posicionamiento de tu sitio web en buscadores como Google, incrementando tu visibilidad y atrayendo más tráfico orgánico.',
  },
  {
    id: '06',
    title: 'Fotografía',
    desc: 'Capturamos imágenes de alta calidad para potenciar la imagen de tu marca. Servicios de fotografía para productos, eventos y contenido visual, asegurando que cada imagen cuente la historia de tu negocio.',
  },
]

export default function Services() {
  return (
    <section id="servicios" className="section-padding">
      <div className="page-container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-label text-primary mb-4">¿Qué hacemos?</p>
          <h2 className="text-display text-3xl md:text-4xl text-text leading-tight mb-4">
            Ofrecemos soluciones de marketing digital diseñadas para hacer crecer tu negocio
          </h2>
          <p className="text-text-muted text-lg">
            Somos un equipo comprometido con brindarte estrategias innovadoras y resultados medibles, adaptándonos a las necesidades de cada cliente.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <article key={s.id} className="card-service">
              <span className="text-label text-text-subtle mb-3 block">{s.id}</span>
              <h3 className="text-display text-xl text-text mb-3">{s.title}</h3>
              <p className="text-text-muted text-[15px] leading-relaxed flex-1">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
