import type { PageKey } from '@/i18n/config';
import { projectsVisible } from '@/data/projects';

/** Páginas que aparecen en el menú (Proyectos solo si el portafolio está activo). */
export function navPages(): PageKey[] {
  const base: PageKey[] = ['services', 'process', 'plans', 'faq'];
  if (projectsVisible()) base.splice(3, 0, 'projects');
  return base;
}
