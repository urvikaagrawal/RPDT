import { Menu, User, X } from 'lucide-react';
import { useState } from 'react';
import { ASSETS } from '../data/content';
import { LANGUAGE_OPTIONS, UI_STRINGS } from '../data/translations';
import type { Language, ViewId } from '../types';

interface NavbarProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenProfile: () => void;
}

export function Navbar({
  activeView,
  onNavigate,
  language,
  onLanguageChange,
  onOpenProfile,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_STRINGS[language];

  const navItems: Array<{ id: ViewId; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'chat', label: t.nav.chat },
    { id: 'schemes', label: t.nav.schemes },
    { id: 'grievance', label: t.nav.grievance },
    { id: 'resources', label: t.nav.resources },
  ];

  const handleNavClick = (view: ViewId) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-border-hairline">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand lockup */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left focus-visible:rounded-md"
        >
          <img
            src={ASSETS.avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-full border border-border-hairline object-cover bg-surface-muted shrink-0"
          />
          <span className="font-display text-lg font-semibold tracking-tight text-ink whitespace-nowrap">
            {t.brandName}
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-forest border-forest'
                    : 'text-ink-muted border-transparent hover:text-ink hover:border-border-hairline'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language selector & profile control */}
        <div className="flex items-center gap-2 shrink-0">
          <label className="sr-only" htmlFor="header-lang-select">
            Select language
          </label>
          <select
            id="header-lang-select"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as Language)}
            className="h-10 px-2.5 rounded-lg border border-border-hairline bg-canvas text-xs sm:text-sm font-medium text-ink hover:border-forest/40 focus-visible:border-forest transition-colors duration-150 shrink-0"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.nativeLabel}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onOpenProfile}
            aria-label={t.nav.profile}
            title={t.nav.profile}
            className="h-10 w-10 rounded-lg border border-border-hairline bg-surface text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors duration-150 flex items-center justify-center shrink-0"
          >
            <User className="w-4.5 h-4.5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden h-10 w-10 rounded-lg border border-border-hairline bg-surface text-ink hover:bg-surface-muted transition-colors duration-150 flex items-center justify-center shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border-hairline bg-surface px-4 py-3 space-y-1"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-forest-soft text-forest'
                    : 'text-ink-muted hover:bg-surface-muted hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
