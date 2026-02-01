const testimonials = [
  {
    name: 'Alberto Hensel',
    role: 'Ex ministro de gobierno',
    service: 'Cobertura fotográfica',
    quote: 'Nos prestaron una gran cobertura fotográfica en el tiempo, nos acompañaron por toda la provincia',
    stars: 5,
  },
  {
    name: 'Bruno Saba',
    role: 'Pumpkink',
    service: 'Diseño Web',
    quote: 'Un trabajo impecable, nuestra web quedó hermosa, trabajamos en equipo eso que vivimos en Nueva Zelanda, la distancia y el uso horario no fueron problema',
    stars: 5,
  },
  {
    name: 'Daniel Banega',
    role: 'Intendente 9 de Julio',
    service: 'Diseño web y mails oficiales',
    quote: 'Nos desarrollaron una web muy funcional a nuestro pedido, nos dieron tecnología al pueblo de 9 de Julio',
    stars: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="section-padding bg-bg-card">
      <div className="page-container">
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="text-label text-primary mb-4">Feedbacks</p>
          <h2 className="text-display text-3xl md:text-4xl text-text leading-tight">
            Algunos de nuestros clientes
          </h2>
          <p className="text-text-muted mt-4">Gracias por confiar en nuestro trabajo</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="p-8 rounded-2xl bg-bg border border-border flex flex-col"
            >
              <div className="flex gap-1 mb-4" aria-hidden>
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} className="text-primary">★</span>
                ))}
              </div>
              <p className="text-text-muted leading-relaxed flex-1 mb-6">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <p className="text-display text-text font-medium">{t.name}</p>
                <p className="text-label text-text-subtle">{t.role}</p>
                <p className="text-label text-primary mt-1">{t.service}</p>
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
