# Cosecha Creativa — Web en Next.js

Landing basada en [cosechacreativa.com.ar](https://cosechacreativa.com.ar/), construida con **Next.js 14** y **Tailwind CSS**.

## Contenido incluido (según el sitio oficial)

- **Hero**: "Marketing Digital en San Juan" / "Te conecta" + descripción y CTA "Escribinos"
- **Lo que nos hace diferentes**: 4 pilares del equipo
- **Servicios**: Marketing Digital y Redes Sociales, Diseño y Branding, Desarrollo y Sistemas, IA, SEO, Fotografía (textos del sitio)
- **IA**: Chats con IA
- **Testimonios**: Alberto Hensel, Bruno Saba, Daniel Banega
- **Contacto**: Email, ubicación, WhatsApp, formulario
- **Footer**: Enlaces a servicios y redes

## Cómo correr el proyecto

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build para producción
npm run build

# Servir build
npm start
```

Abrí [http://localhost:3000](http://localhost:3000) en el navegador.

## Desplegar en Vercel

1. Subí el proyecto a GitHub.
2. En [Vercel](https://vercel.com) → Add New Project → importá el repo.
3. Vercel detecta Next.js y despliega automáticamente.

## Estructura

- `app/` — Layout, página principal, estilos globales
- `components/` — Navbar, Hero, Diferencias, Services, SeccionIA, Testimonials, Contact, Footer
- `lib/contact.js` — **Datos de contacto**: email, WhatsApp (+54 264 546 8012), blog, redes. Actualizá este archivo para cambiar enlaces en toda la web.
