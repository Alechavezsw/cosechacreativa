'use client'

import { useState } from 'react'
import Link from 'next/link'

import { contact } from '@/lib/contact'

const navLinks = [
  { label: 'Home', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'IA', href: '#ia' },
  { label: 'Blog', href: contact.blog, external: true },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-5 bg-bg/95 backdrop-blur-md border-b border-border">
      <div className="page-container flex justify-between items-center">
        <Link
          href="#inicio"
          className="text-display text-lg text-text hover:text-primary transition-colors"
        >
          Cosecha Creativa
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href, external }) => (
            external ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-label text-text-muted hover:text-primary transition-colors"
              >
                {label}
              </a>
            ) : (
              <Link
                key={label}
                href={href}
                className="text-label text-text-muted hover:text-primary transition-colors"
              >
                {label}
              </Link>
            )
          ))}
        </div>

        <button
          type="button"
          className="md:hidden p-2 rounded-lg text-text hover:bg-bg-card transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden page-container py-4 border-t border-border flex flex-col gap-3">
          {navLinks.map(({ label, href, external }) => (
            external ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-label text-text-muted hover:text-primary py-2"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ) : (
              <Link
                key={label}
                href={href}
                className="text-label text-text-muted hover:text-primary py-2"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            )
          ))}
        </div>
      )}
    </nav>
  )
}
