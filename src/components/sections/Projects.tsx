import { SectionHeading, sectionClass } from '@/components/ui/SectionHeading';
import { Arrow } from '@/components/ui/Arrow';
import { PROJECTS, projectsVisible } from '@/data/projects';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';
import { fmt } from '@/lib/format';

/** Portafolio. No se renderiza mientras SHOW_PROJECTS sea false o la lista esté vacía. */
export function Projects({ locale, t, level = 2 }: { locale: Locale; t: Dictionary; level?: 1 | 2 }) {
  if (!projectsVisible()) return null;
  const p = t.projects;
  // Si la sección es el título de la página (h1), los ítems son h2 (sin saltar niveles)
  const Item = level === 1 ? 'h2' : 'h3';
  return (
    <section aria-labelledby="projects-title" className={sectionClass(level)}>
      <div className="container-x">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} intro={p.intro} id="projects-title" level={level} />
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-20" data-reveal-group>
          {PROJECTS.map((pr) => (
            <li key={pr.id} data-reveal-item className="tile tile-hover group overflow-hidden">
              <a href={pr.url} target="_blank" rel="noopener noreferrer" className="block">
                <div className="aspect-[16/10] overflow-hidden bg-surface">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pr.image}
                    srcSet={`${pr.imageSmall} 800w, ${pr.image} 1600w`}
                    sizes="(min-width: 48rem) 40rem, 100vw"
                    width={1600}
                    height={1000}
                    alt={fmt(p.imageAlt, { name: pr.name })}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <Item className="text-h3 font-semibold">{pr.name}</Item>
                    <p className="mt-2 text-mute">{pr.description[locale]}</p>
                    <p className="caption mt-3 text-faint">
                      {pr.year} · {pr.tags[locale].join(' · ')}
                    </p>
                  </div>
                  <span className="caption inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-accent-soft">
                    {p.visit}
                    <Arrow />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
