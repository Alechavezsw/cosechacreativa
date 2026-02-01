export default function Hero() {
  return (
    <section id="inicio" className="min-h-[90vh] flex flex-col justify-center pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="page-container text-center max-w-3xl mx-auto">
        <p className="text-label text-primary mb-6">
          Marketing Digital en San Juan
        </p>
        <h1 className="text-display text-4xl sm:text-5xl md:text-6xl text-text leading-[1.08] mb-6">
          Te conecta
        </h1>
        <p className="text-lg text-text-muted leading-relaxed mb-10">
          Elaboramos estrategias de marketing digital, gestionamos tus redes sociales, creamos contenido, desarrollamos tu sitio web, llevamos adelante campañas publicitarias en redes sociales, cubrimos tu evento, posicionamos tu negocio y diseñamos todo lo que sea diseñable.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a href="#contacto" className="btn-primary">
            Escribinos
          </a>
        </div>
        <p className="text-label text-text-subtle mb-8">
          Desde San Juan, Argentina
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-label text-text-muted">
          <span>Estrategias</span>
          <span>Redes Sociales</span>
          <span>Diseño</span>
          <span>Posicionamiento</span>
        </div>
      </div>
    </section>
  )
}
