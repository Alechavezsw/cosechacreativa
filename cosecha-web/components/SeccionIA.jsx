export default function SeccionIA() {
  return (
    <section id="ia" className="section-padding bg-bg-card">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div>
            <p className="text-label text-primary mb-4">Inteligencia Artificial</p>
            <h2 className="text-display text-3xl md:text-4xl text-text leading-tight mb-4">
              Chats con IA
            </h2>
            <p className="text-text-muted text-lg leading-relaxed mb-8 max-w-md">
              Implementamos soluciones de IA que automatizan tareas, optimizan procesos y mejoran la experiencia del usuario. Desarrollamos chats con IA a medida para tu negocio.
            </p>
            <a href="#contacto" className="btn-primary">
              Consultar
            </a>
          </div>
          <div className="relative flex items-center justify-center min-h-[260px] rounded-2xl bg-bg border border-border overflow-hidden">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)`,
                backgroundSize: '32px 32px',
              }}
            />
            <div className="relative w-40 h-40 rounded-full border-2 border-primary/40 border-dashed" />
          </div>
        </div>
      </div>
    </section>
  )
}
