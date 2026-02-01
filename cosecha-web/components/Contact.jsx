'use client'

import { contact } from '@/lib/contact'

export default function Contact() {
  return (
    <section id="contacto" className="section-padding">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          <div className="lg:col-span-5">
            <p className="text-label text-primary mb-4">Contacto</p>
            <h2 className="text-display text-3xl md:text-4xl text-text leading-tight mb-4">
              Escribinos
            </h2>
            <p className="text-text-muted text-lg mb-10">
              Estamos para ayudarte con tu presencia digital. Contanos tu proyecto.
            </p>
            <div className="space-y-8">
              <div>
                <p className="text-label text-text-subtle mb-2">Email</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-lg font-medium text-text hover:text-primary transition-colors"
                >
                  {contact.email}
                </a>
              </div>
              <div>
                <p className="text-label text-text-subtle mb-2">Ubicación</p>
                <p className="text-lg font-medium text-text">{contact.ubicacion}</p>
                <p className="text-label text-text-subtle mt-1">Atendemos globalmente</p>
              </div>
              <div>
                <p className="text-label text-text-subtle mb-2">WhatsApp</p>
                <a
                  href={contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-medium text-text hover:text-primary transition-colors"
                >
                  +54 264 546 8012
                </a>
                <p className="text-label text-text-subtle mt-1">Escribinos por WhatsApp</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="text-label text-text-subtle block mb-3">Nombre</label>
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    className="w-full bg-bg-card border border-border rounded-xl px-4 py-3 text-text placeholder:text-text-subtle focus:border-primary transition-colors outline-none"
                  />
                </div>
                <div>
                  <label className="text-label text-text-subtle block mb-3">Email</label>
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="w-full bg-bg-card border border-border rounded-xl px-4 py-3 text-text placeholder:text-text-subtle focus:border-primary transition-colors outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-label text-text-subtle block mb-3">Mensaje</label>
                <textarea
                  rows={4}
                  placeholder="Contanos en qué podemos ayudarte..."
                  className="w-full bg-bg-card border border-border rounded-xl px-4 py-3 text-text placeholder:text-text-subtle focus:border-primary transition-colors outline-none resize-none"
                />
              </div>
              <button type="submit" className="btn-primary">
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
