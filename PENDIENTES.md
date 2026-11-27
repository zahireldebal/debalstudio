# PENDIENTES

Lo que sigue pendiente para dar el sitio por terminado. Marca cada ítem cuando esté listo.

---

## 1. Contenido

- [ ] **Portafolio.** Está implementado pero oculto y sin proyectos. Cuando tengas proyectos publicados **con permiso del cliente**, agrégalos en [src/data/projects.ts](src/data/projects.ts) y pon `SHOW_PROJECTS = true` (ver README). El campo `country` del tipo `Project` todavía admite `'UY'`: cámbialo a `'VE' | 'BR' | 'other'` al cargar el primero.
- [ ] **Instagram.** Cuando exista la cuenta, completa `BUSINESS.instagram` y `BUSINESS.instagramHandle` en [src/data/business.ts](src/data/business.ts). El link aparece solo en el footer y en el JSON-LD.
- [ ] **Intro del logo.** Está activa la versión con el giro del ícono "D" (`ICON_INTRO = true` en [src/components/intro/HeroLogo.tsx](src/components/intro/HeroLogo.tsx)). Con `false`, el hero muestra solo la palabra.

## 2. Repositorio y Cloudflare

- [ ] **Primer push** a `https://github.com/zahireldebal/debalstudio.git` (rama `main`). El repo local ya está iniciado y apuntado a ese remote.
- [ ] **Crear el proyecto en Cloudflare**: **Workers & Pages → Create → Import a repository**, repositorio `debalstudio`, nombre `debalstudio` (pasos en el README, "Publicar en Cloudflare Workers").
- [ ] **Cargar la clave de Web3Forms** de Debal Studio en `NEXT_PUBLIC_WEB3FORMS_KEY` (**Settings → Build → Variables and secrets**) y `NODE_VERSION` = `24`. Para desarrollo, en `.env.local`.
- [ ] **Token de Cloudflare Web Analytics** (opcional). El código ya está listo. Pasos en el README, sección "Analítica".

## 3. Dominio

Cuando compres el dominio (pasos en el README):

- [ ] Cargar `NEXT_PUBLIC_SITE_URL` = `https://tu-dominio` en Cloudflare y volver a desplegar (sin tocar código). Hoy la URL es `https://debalstudio.zahireldebal.workers.dev`. Afecta canonical, hreflang, sitemap, robots y Open Graph.
- [ ] Dar de alta el sitio en Google Search Console y enviar `/sitemap.xml`. Conviene esperar al dominio para no registrar la URL de `workers.dev`.
- [ ] Medir con PageSpeed Insights en `/es/`, `/pt/` y `/en/`, y revisar los headers con https://securityheaders.com.
  - En las pruebas locales, Lighthouse en mobile dio 58–63 en el inicio por un tiempo de bloqueo alto que no aparece en un trace normal: es raster por software del Chrome headless sobre el fondo animado del hero (el mismo del sitio anterior). Las páginas internas dan 99 en escritorio. Confirmar con PageSpeed en producción.

## 4. Para revisar con un profesional

Los textos legales están en [src/i18n/legal/](src/i18n/legal/), en los 3 idiomas, y terminan con la nota "Este documento es informativo y no reemplaza asesoría legal". Describen solo lo que el sitio hace de verdad, con la redacción más prudente posible. Versión vigente de la Política de Privacidad: **v2.0 (2026-11-27)**.

1. **Responsable.** Redactado: "Debal Studio es el nombre comercial con el que Zahir Alfonso Mora presta servicios… como profesional independiente". Confirmar si hay registro (por ejemplo, MEI o CNPJ en Brasil, RIF en Venezuela) y, si lo hay, agregarlo.

2. **Venezuela.**
   - No hay ley integral de protección de datos. Redactado sobre la Constitución (art. 28, habeas data; art. 60, honor, vida privada, intimidad y límites al uso de la informática) y la Ley Especial contra los Delitos Informáticos (2001), que sanciona la violación de la privacidad de la data personal.
   - Base: consentimiento expresado al enviar el formulario.
   - A revisar: si conviene citar artículos concretos de la Ley Especial (capítulo de delitos contra la privacidad) y la jurisprudencia del TSJ sobre habeas data.

3. **Brasil (LGPD).**
   - Bases: art. 7º, incisos I (consentimiento) y V (procedimientos preliminares a un contrato, a pedido del titular), citados literalmente en la versión en portugués.
   - Derechos del art. 18, reclamo ante la ANPD, transferencia internacional por el art. 33 (inciso IX en relación con el art. 7º, V) y conservación según los arts. 15 y 16.
   - A revisar: si alcanza esa base para la transferencia internacional o conviene agregar al formulario un consentimiento específico y destacado (art. 33, inciso VIII). Como agente de pequeño porte (Resolución CD/ANPD nº 2/2022) no es obligatorio designar encargado, pero sí ofrecer un canal: hoy es el email.

4. **Conservación.** Sin contratación, hasta 12 meses desde el último contacto. Con contratación, mientras dure la relación y los plazos legales. A revisar: plazos fiscales aplicables en Brasil y en Venezuela.

5. **Web3Forms, Gmail y Cloudflare.** Mismos textos que en la versión anterior del sitio (Web3Forms: Web3Creative, India, servidores en EE. UU., no guarda el contenido). Conviene leer a mano https://web3forms.com/privacy y https://web3forms.com/terms.

6. **Términos de uso: ley aplicable.** Redactado: leyes de Brasil, sin perjuicio de los derechos del consumidor de cada país (CDC, Ley 8.078/1990, en Brasil; normativa venezolana sobre acceso a bienes y servicios). Confirmar la elección de ley.

7. **Política de Cookies.** Sin cookies de seguimiento; solo almacenamiento local esencial (`debal:locale`, `debal:contact-draft`, `debal:intro`) y analítica sin cookies, por eso no hay banner.

Si cambias la Política de Privacidad, actualiza `PRIVACY_POLICY` (versión y fecha) y `LEGAL_UPDATED` en [src/data/business.ts](src/data/business.ts). La versión aceptada viaja en cada email como registro del consentimiento.
