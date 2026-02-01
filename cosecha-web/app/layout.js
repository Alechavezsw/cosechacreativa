import { DM_Sans, Outfit } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata = {
  title: 'Cosecha Creativa | Marketing Digital en San Juan',
  description: 'Elaboramos estrategias de marketing digital, gestionamos redes sociales, creamos contenido, desarrollamos sitios web y diseñamos todo lo que sea diseñable. Desde San Juan, Argentina.',
  openGraph: {
    title: 'Cosecha Creativa | Marketing Digital en San Juan',
    description: 'Estrategias de marketing digital, redes sociales, diseño web, IA y más. Desde San Juan, Argentina.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${dmSans.variable} ${outfit.variable}`}>
      <body className="min-h-screen bg-bg text-text font-sans antialiased">
        <div className="min-h-screen bg-bg bg-[radial-gradient(ellipse_100%_80%_at_50%_-30%,var(--color-primary-soft),transparent_50%)] bg-[radial-gradient(ellipse_60%_50%_at_100%_0%,rgba(234,179,8,0.04),transparent_50%)]">
          {children}
        </div>
      </body>
    </html>
  )
}
