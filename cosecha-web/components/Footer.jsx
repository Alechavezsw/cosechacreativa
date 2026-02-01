import Link from 'next/link'
import { contact } from '@/lib/contact'

const serviceLinks = [
  { label: 'Gestión de Redes Sociales', href: '#servicios' },
  { label: 'Diseño Web', href: '#servicios' },
  { label: 'Publicidad en Redes', href: '#servicios' },
  { label: 'SEO', href: '#servicios' },
  { label: 'Branding', href: '#servicios' },
  { label: 'Desarrollo web + IA', href: '#ia' },
  { label: 'Chats con IA', href: '#ia' },
  { label: 'Fotografía', href: '#servicios' },
]

export default function Footer() {
  return (
    <footer className="py-16 border-t border-border bg-bg-card">
      <div className="page-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <p className="text-display text-text text-lg mb-4">Cosecha Creativa</p>
            <p className="text-label text-text-subtle">
              Marketing Digital en San Juan, Argentina. Más de 19 años diseñando webs y estrategias.
            </p>
          </div>
          <div>
            <p className="text-label text-primary mb-4">Servicios</p>
            <ul className="space-y-2">
              {serviceLinks.slice(0, 4).map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-text-muted hover:text-primary transition-colors text-sm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-label text-primary mb-4">Más</p>
            <ul className="space-y-2">
              {serviceLinks.slice(4, 8).map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-text-muted hover:text-primary transition-colors text-sm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-label text-primary mb-4">Redes</p>
            <div className="flex gap-4">
              <a href={contact.redes.facebook} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors text-sm">
                Facebook
              </a>
              <a href={contact.redes.instagram} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors text-sm">
                Instagram
              </a>
              <a href={contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-primary transition-colors text-sm">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-label text-text-subtle">© {new Date().getFullYear()} Cosecha Creativa</p>
          <p className="text-label text-text-subtle">San Juan, Argentina</p>
        </div>
      </div>
    </footer>
  )
}
