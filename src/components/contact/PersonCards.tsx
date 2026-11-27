import { Flag } from '@/components/brand/Flag';
import { WHATSAPP, type CountryCode } from '@/data/business';
import { whatsappUrl } from '@/lib/contact';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n';

/** Tarjetas "Venezuela" y "Brasil" con WhatsApp directo (el número no se muestra). */
export function PersonCards({ locale, t, common }: { locale: Locale; t: Dictionary['contact']; common: Dictionary['common'] }) {
  const order: CountryCode[] = locale === 'es' ? ['VE', 'BR'] : ['BR', 'VE'];
  return (
    <div>
      <p className="caption text-faint">{t.direct}</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {order.map((code) => {
          const line = WHATSAPP[code];
          return (
            <li key={code} className="tile tile-hover flex items-center justify-between gap-4 p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <Flag code={code} label={common.flags[code]} className="h-5 w-7" />
                <div>
                  <p className="font-medium">{t.cards[code]}</p>
                  <p className="text-sm text-mute">{t.cardsNote[code]}</p>
                </div>
              </div>
              <a
                href={whatsappUrl(line.number, t.directGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.whatsappTo[code]}
                className="btn btn-ghost !min-h-11 !px-4"
              >
                <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
                </svg>
                <span aria-hidden="true">WhatsApp</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
