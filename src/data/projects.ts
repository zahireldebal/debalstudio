/**
 * Portafolio ("Trabajos"). Cada proyecto se publica con permiso del cliente.
 * Con SHOW_PROJECTS = true y al menos un proyecto, la página y el link del menú aparecen solos.
 *
 * Imágenes: public/projects/<id>.webp (1600 × 1000) y <id>-800.webp. Se generan a partir
 * de capturas del sitio publicado (escritorio + celular superpuesto).
 */
import type { Locale } from '@/i18n/config';

export const SHOW_PROJECTS = true;

export interface Project {
  id: string;
  name: string;
  url: string;
  /** Ruta dentro de /public, ej.: /projects/autoglass.webp (16:10). */
  image: string;
  /** Versión de 800 px de ancho (srcset). */
  imageSmall: string;
  year: number;
  tags: Record<Locale, string[]>;
  description: Record<Locale, string>;
}

export const PROJECTS: Project[] = [
  {
    id: 'autoglass',
    name: 'Autoglass Parabrisas',
    url: 'https://autoglass.com.uy/',
    image: '/projects/autoglass.webp',
    imageSmall: '/projects/autoglass-800.webp',
    year: 2026,
    tags: {
      es: ['Landing page', 'Simulador 3D', 'Cotización por WhatsApp'],
      pt: ['Landing page', 'Simulador 3D', 'Orçamento pelo WhatsApp'],
      en: ['Landing page', '3D simulator', 'WhatsApp quotes'],
    },
    description: {
      es: 'Landing page para un importador de cristales automotrices, con un simulador 3D interactivo de láminas de seguridad y un formulario que arma la cotización por WhatsApp.',
      pt: 'Landing page para um importador de vidros automotivos, com um simulador 3D interativo de películas de segurança e um formulário que monta o orçamento pelo WhatsApp.',
      en: 'Landing page for an automotive glass importer, with an interactive 3D simulator for security films and a form that builds the quote request on WhatsApp.',
    },
  },
  {
    id: 'azes',
    name: 'Azes Barbería',
    url: 'https://azesbarberia.zahireldebal.workers.dev/',
    image: '/projects/azes.webp',
    imageSmall: '/projects/azes-800.webp',
    year: 2026,
    tags: {
      es: ['Sitio web', 'Reservas con Fresha', '3 idiomas'],
      pt: ['Site', 'Agendamento com Fresha', '3 idiomas'],
      en: ['Website', 'Fresha booking', '3 languages'],
    },
    description: {
      es: 'Sitio web para una barbería, en español, inglés y portugués, con reservas online integradas a Fresha, servicios con precios, equipo y productos.',
      pt: 'Site para uma barbearia, em espanhol, inglês e português, com agendamento online integrado à Fresha, serviços com preços, equipe e produtos.',
      en: 'Website for a barbershop in Spanish, English and Portuguese, with online booking integrated with Fresha, services and prices, team and products.',
    },
  },
  {
    id: 'lodejuan',
    name: 'Lo de Juan y Cristina',
    url: 'https://lodejuanycristina.zahireldebal.workers.dev/',
    image: '/projects/lodejuan.webp',
    imageSmall: '/projects/lodejuan-800.webp',
    year: 2026,
    tags: {
      es: ['Sitio web', 'Carta y pastas', 'Modo claro y oscuro'],
      pt: ['Site', 'Cardápio e massas', 'Modo claro e escuro'],
      en: ['Website', 'Menu and pasta', 'Light and dark mode'],
    },
    description: {
      es: 'Sitio web para un restaurante de campo especializado en pastas artesanales, en español e inglés, con la carta, pastas a domicilio, galería, eventos, cómo llegar y contacto por WhatsApp.',
      pt: 'Site para um restaurante de campo especializado em massas artesanais, em espanhol e inglês, com cardápio, massas para entrega, galeria, eventos, como chegar e contato pelo WhatsApp.',
      en: 'Website for a countryside restaurant specializing in handmade pasta, in Spanish and English, with the menu, pasta delivery, gallery, events, directions and WhatsApp contact.',
    },
  },
];

export const projectsVisible = () => SHOW_PROJECTS && PROJECTS.length > 0;
