import { ExternalLink, MessageSquare } from 'lucide-react';
import { FEATURED_SCHEMES } from '../data/content';
import { pickText, UI_STRINGS } from '../data/translations';
import type { Language } from '../types';

interface SchemesViewProps {
  language: Language;
  onAskAboutScheme: (prompt: string, topic: string) => void;
}

export function SchemesView({ language, onAskAboutScheme }: SchemesViewProps) {
  const t = UI_STRINGS[language];

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-2xl mb-8 pb-5 border-b border-border-hairline">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          {t.schemes.heading}
        </h1>
        <p className="mt-2.5 text-[15px] text-ink-muted leading-relaxed">
          {t.schemes.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FEATURED_SCHEMES.map((scheme) => (
          <article
            key={scheme.id}
            className="bg-surface border border-border-hairline rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs text-ink-subtle mb-1">
                {pickText(scheme.department, language)}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug">
                {pickText(scheme.name, language)}
              </h2>
              <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                {pickText(scheme.summary, language)}
              </p>

              <dl className="mt-5 pt-4 border-t border-border-hairline space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-ink mb-0.5">
                    {t.schemes.eligibilityLabel}
                  </dt>
                  <dd className="text-ink-muted leading-relaxed">
                    {pickText(scheme.whoCanApply, language)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-ink mb-0.5">
                    {t.schemes.howToApplyLabel}
                  </dt>
                  <dd className="text-ink-muted leading-relaxed">
                    {pickText(scheme.keySteps, language)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 pt-4 border-t border-border-hairline flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  onAskAboutScheme(
                    pickText(scheme.askPrompt, language),
                    pickText(scheme.name, language),
                  )
                }
                className="h-10 px-4 rounded-lg bg-forest text-white text-sm font-medium hover:bg-forest-hover transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4" strokeWidth={1.75} />
                <span>{t.schemes.askAssistant}</span>
              </button>
              <a
                href={scheme.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-forest hover:text-forest-hover inline-flex items-center gap-1 underline underline-offset-2 whitespace-nowrap shrink-0"
              >
                <span>{t.schemes.officialPortal}</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
