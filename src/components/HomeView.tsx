import {
  ArrowRight,
  Building2,
  ExternalLink,
  FileText,
  Landmark,
  MessageSquare,
  Scale,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { ASSETS, FEATURED_SCHEMES, OFFICIAL_RESOURCES, QUICK_TOPICS } from '../data/content';
import { pickText, UI_STRINGS } from '../data/translations';
import type { Language, QuickTopic, ViewId } from '../types';

interface HomeViewProps {
  language: Language;
  grievanceCount: number;
  onStartChat: (prompt?: string, topic?: string) => void;
  onNavigate: (view: ViewId) => void;
}

const TOPIC_ICONS = {
  scale: Scale,
  landmark: Landmark,
  shield: ShieldCheck,
  building: Building2,
  wallet: Wallet,
  fileText: FileText,
} as const;

export function HomeView({ language, grievanceCount, onStartChat, onNavigate }: HomeViewProps) {
  const t = UI_STRINGS[language];
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [schemeImgFailed, setSchemeImgFailed] = useState<Record<string, boolean>>({});

  const handleTopicClick = (topic: QuickTopic) => {
    if (topic.targetView === 'grievance') {
      onNavigate('grievance');
      return;
    }
    onStartChat(pickText(topic.starterPrompt, language), pickText(topic.title, language));
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* Hero Section */}
      <section className="border-b border-border-hairline bg-surface">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-12 items-stretch">
            <div className="flex flex-col justify-center">
              <p className="text-xs font-medium text-ink-subtle mb-3">
                {t.hero.kicker}
              </p>
              <h1 className="font-display text-[clamp(2.1rem,4vw,3.45rem)] font-semibold leading-[1.08] tracking-tight text-ink">
                {t.hero.heading}
              </h1>
              <p className="mt-4 text-base sm:text-[17px] text-ink-muted leading-relaxed max-w-[60ch]">
                {t.hero.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onStartChat()}
                  className="h-12 px-6 rounded-lg bg-forest text-white text-sm sm:text-[15px] font-medium hover:bg-forest-hover active:scale-[0.99] transition-all duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="w-4.5 h-4.5" strokeWidth={1.75} />
                  <span>{t.hero.startChat}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('grievance')}
                  className="h-12 px-5 rounded-lg border border-border-hairline bg-canvas text-ink text-sm sm:text-[15px] font-medium hover:border-forest/40 hover:bg-surface-muted transition-colors duration-150 inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.fileGrievance}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>

              <p className="mt-5 text-xs text-ink-subtle">
                {t.hero.trustLine}
              </p>
            </div>

            <figure className="flex flex-col min-h-[260px] lg:min-h-0">
              {heroImgFailed ? (
                <div className="w-full h-full min-h-[260px] rounded-xl border border-border-hairline bg-forest-soft flex flex-col items-center justify-center p-8 text-center">
                  <Landmark className="w-10 h-10 text-forest mb-3" strokeWidth={1.5} />
                  <p className="font-display text-lg font-semibold text-ink">{t.brandName}</p>
                </div>
              ) : (
                <img
                  src={ASSETS.heroField}
                  alt={t.hero.photoCaption}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full min-h-[260px] lg:max-h-[420px] rounded-xl border border-border-hairline object-cover"
                />
              )}
              <figcaption className="mt-2.5 text-xs text-ink-subtle leading-snug">
                {t.hero.photoCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Six Quick Assistance Shortcut Cards */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              {t.dashboard.heading}
            </h2>
            <p className="mt-1.5 text-[15px] text-ink-muted max-w-2xl">
              {t.dashboard.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {QUICK_TOPICS.map((topic, idx) => {
            const Icon = TOPIC_ICONS[topic.icon];
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleTopicClick(topic)}
                className="group text-left bg-surface border border-border-hairline rounded-xl p-5 hover:border-forest/55 hover:bg-forest-soft/25 transition-colors duration-150 flex flex-col justify-between min-h-[168px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <Icon className="w-5 h-5 text-forest" strokeWidth={1.75} />
                    <span className="text-xs font-mono text-ink-subtle tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink leading-snug">
                    {pickText(topic.title, language)}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                    {pickText(topic.description, language)}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border-hairline flex items-center justify-between text-xs font-medium text-forest">
                  <span>{t.dashboard.openTopic}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Government Schemes */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 pb-4 border-b border-border-hairline">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              {t.schemes.heading}
            </h2>
            <p className="mt-1.5 text-[15px] text-ink-muted max-w-2xl">
              {t.schemes.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('schemes')}
            className="h-10 px-4 rounded-lg border border-border-hairline bg-surface text-sm font-medium text-ink hover:border-forest/40 hover:bg-surface-muted transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            <span>{t.schemes.viewAll}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_SCHEMES.slice(0, 2).map((scheme) => (
            <article
              key={scheme.id}
              className="bg-surface border border-border-hairline rounded-xl overflow-hidden flex flex-col"
            >
              {scheme.image && !schemeImgFailed[scheme.id] ? (
                <img
                  src={scheme.image}
                  alt={pickText(scheme.name, language)}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setSchemeImgFailed((prev) => ({ ...prev, [scheme.id]: true }))
                  }
                  className="w-full h-48 object-cover border-b border-border-hairline"
                />
              ) : (
                <div className="w-full h-48 bg-forest-soft border-b border-border-hairline flex items-center justify-center">
                  <Landmark className="w-9 h-9 text-forest" strokeWidth={1.5} />
                </div>
              )}
              <div className="p-5 flex flex-col flex-1">
                <p className="text-xs text-ink-subtle mb-1">
                  {pickText(scheme.department, language)}
                </p>
                <h3 className="font-display text-xl font-semibold text-ink leading-snug">
                  {pickText(scheme.name, language)}
                </h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">
                  {pickText(scheme.summary, language)}
                </p>

                <div className="mt-5 pt-4 border-t border-border-hairline flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onStartChat(
                        pickText(scheme.askPrompt, language),
                        pickText(scheme.name, language),
                      )
                    }
                    className="h-10 px-4 rounded-lg bg-forest text-white text-xs sm:text-sm font-medium hover:bg-forest-hover transition-colors whitespace-nowrap shrink-0"
                  >
                    {t.schemes.askAssistant}
                  </button>
                  <a
                    href={scheme.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm font-medium text-forest hover:text-forest-hover inline-flex items-center gap-1 underline underline-offset-2 whitespace-nowrap shrink-0"
                  >
                    <span>{t.schemes.officialPortal}</span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Grievance Redressal Teaser Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="bg-surface border border-border-hairline rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              {t.grievanceTeaser.heading}
            </h2>
            <p className="mt-2 text-[15px] text-ink-muted leading-relaxed">
              {t.grievanceTeaser.subtitle}
            </p>
            <p className="mt-3 text-xs text-ink-subtle leading-relaxed">
              {t.grievanceTeaser.demoNotice}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('grievance')}
              className="h-12 px-6 rounded-lg bg-forest text-white text-sm font-medium hover:bg-forest-hover transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4" strokeWidth={1.75} />
              <span>{t.grievanceTeaser.cta}</span>
            </button>
            <span className="text-xs text-ink-subtle tabular-nums">
              {grievanceCount} {t.grievanceTeaser.loggedCount}
            </span>
          </div>
        </div>
      </section>

      {/* Official Resources Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-border-hairline">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              {t.resources.heading}
            </h2>
            <p className="mt-1.5 text-[15px] text-ink-muted max-w-2xl">
              {t.resources.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('resources')}
            className="h-10 px-4 rounded-lg border border-border-hairline bg-surface text-sm font-medium text-ink hover:border-forest/40 hover:bg-surface-muted transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            <span>{t.resources.viewAll}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="bg-surface border border-border-hairline rounded-xl divide-y divide-border-hairline">
          {OFFICIAL_RESOURCES.map((res) => (
            <div
              key={res.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="max-w-2xl">
                <p className="text-xs text-ink-subtle">
                  {pickText(res.organization, language)} · {res.displayUrl}
                </p>
                <h3 className="font-display text-lg font-semibold text-ink mt-0.5">
                  {pickText(res.title, language)}
                </h3>
                <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                  {pickText(res.description, language)}
                </p>
              </div>
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 rounded-lg border border-border-hairline bg-canvas text-sm font-medium text-forest hover:bg-forest hover:text-white hover:border-forest transition-colors duration-150 inline-flex items-center gap-1.5 self-start sm:self-center whitespace-nowrap shrink-0"
              >
                <span>{t.resources.visitPortal}</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
