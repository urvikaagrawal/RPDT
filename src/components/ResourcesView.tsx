import { ExternalLink } from 'lucide-react';
import { OFFICIAL_RESOURCES } from '../data/content';
import { pickText, UI_STRINGS } from '../data/translations';
import type { Language } from '../types';

interface ResourcesViewProps {
  language: Language;
}

export function ResourcesView({ language }: ResourcesViewProps) {
  const t = UI_STRINGS[language];

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-2xl mb-8 pb-5 border-b border-border-hairline">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          {t.resources.heading}
        </h1>
        <p className="mt-2.5 text-[15px] text-ink-muted leading-relaxed">
          {t.resources.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {OFFICIAL_RESOURCES.map((res, idx) => (
          <article
            key={res.id}
            className="bg-surface border border-border-hairline rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-ink-subtle mb-2">
                <span>{pickText(res.organization, language)}</span>
                <span className="font-mono tabular-nums">0{idx + 1}</span>
              </div>
              <h2 className="font-display text-xl font-semibold text-ink leading-snug">
                {pickText(res.title, language)}
              </h2>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                {pickText(res.description, language)}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-border-hairline flex items-center justify-between gap-3">
              <span className="text-xs font-mono text-ink-subtle truncate">
                {res.displayUrl}
              </span>
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 rounded-lg bg-forest text-white text-sm font-medium hover:bg-forest-hover transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>{t.resources.visitPortal}</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
