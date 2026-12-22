import { ExternalLink } from 'lucide-react';
import { OFFICIAL_RESOURCES } from '../data/content';
import { pickText, UI_STRINGS } from '../data/translations';
import type { Language, ViewId } from '../types';

interface FooterProps {
  language: Language;
  onNavigate: (view: ViewId) => void;
}

export function Footer({ language, onNavigate }: FooterProps) {
  const t = UI_STRINGS[language];

  return (
    <footer className="border-t border-border-hairline bg-surface mt-auto">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr_1fr] gap-8">
          <div>
            <p className="font-display text-lg font-semibold text-ink">{t.brandName}</p>
            <p className="mt-2 text-sm text-ink-muted leading-relaxed max-w-md">
              {t.footer.tagline}
            </p>
            <div className="mt-4 text-xs text-ink-subtle space-y-1">
              <p className="font-semibold text-ink">{t.footer.helplineLabel}</p>
              <p className="tabular-nums">{t.footer.helplineValue}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-ink mb-3">{t.footer.linksHeading}</p>
            <ul className="space-y-2 text-sm text-ink-muted">
              {(['home', 'chat', 'schemes', 'grievance', 'resources'] as ViewId[]).map((view) => (
                <li key={view}>
                  <button
                    type="button"
                    onClick={() => onNavigate(view)}
                    className="hover:text-forest transition-colors"
                  >
                    {t.nav[view]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-ink mb-3">{t.footer.portalsHeading}</p>
            <ul className="space-y-2 text-sm text-ink-muted">
              {OFFICIAL_RESOURCES.map((res) => (
                <li key={res.id}>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-forest transition-colors"
                  >
                    <span>{pickText(res.title, language)}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border-hairline space-y-2">
          <p className="text-xs font-semibold text-ink">{t.footer.disclaimerTitle}</p>
          <p className="text-xs text-ink-subtle leading-relaxed max-w-4xl">
            {t.footer.disclaimerBody}
          </p>
          <p className="text-xs text-ink-subtle pt-2">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
