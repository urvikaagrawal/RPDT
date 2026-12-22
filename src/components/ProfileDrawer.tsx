import { X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { STATES_AND_DISTRICTS } from '../data/content';
import { LANGUAGE_OPTIONS, UI_STRINGS } from '../data/translations';
import type { GrievanceRecord, Language, UserProfile } from '../types';

interface ProfileDrawerProps {
  open: boolean;
  onClose: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  profile: UserProfile;
  onSaveProfile: (next: UserProfile) => void;
  grievances: GrievanceRecord[];
  onGoToGrievance: () => void;
}

export function ProfileDrawer({
  open,
  onClose,
  language,
  onLanguageChange,
  profile,
  onSaveProfile,
  grievances,
  onGoToGrievance,
}: ProfileDrawerProps) {
  const t = UI_STRINGS[language];
  const [fullName, setFullName] = useState(profile.fullName);
  const [state, setState] = useState(profile.state || 'Karnataka');
  const [district, setDistrict] = useState(profile.district);
  const [societyName, setSocietyName] = useState(profile.societyName);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    setFullName(profile.fullName);
    setState(profile.state || 'Karnataka');
    setDistrict(profile.district);
    setSocietyName(profile.societyName);
  }, [profile, open]);

  if (!open) return null;

  const statesList = Object.keys(STATES_AND_DISTRICTS);
  const districtsList = state ? STATES_AND_DISTRICTS[state] || [] : [];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      fullName: fullName.trim(),
      state,
      district,
      societyName: societyName.trim(),
    });
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={t.profile.title}>
      <button
        type="button"
        aria-label={t.profile.close}
        onClick={onClose}
        className="flex-1 bg-black/25 transition-opacity"
      />
      <div className="w-full max-w-md bg-surface border-l border-border-hairline h-full flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-border-hairline flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">{t.profile.title}</h2>
            <p className="text-xs text-ink-subtle mt-0.5">{t.profile.localNote}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.profile.close}
            className="h-9 w-9 rounded-lg border border-border-hairline flex items-center justify-center text-ink-muted hover:text-ink"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <p className="text-sm text-ink-muted leading-relaxed">{t.profile.subtitle}</p>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label htmlFor="prof-lang" className="block text-sm font-medium text-ink mb-1">
                {t.profile.preferredLanguage}
              </label>
              <select
                id="prof-lang"
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                className="w-full h-11 px-3 rounded-lg border border-border-hairline bg-canvas text-sm text-ink"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.nativeLabel} ({opt.label})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="prof-name" className="block text-sm font-medium text-ink mb-1">
                {t.profile.fullName}
              </label>
              <input
                id="prof-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-lg border border-border-hairline bg-canvas text-sm text-ink"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="prof-state" className="block text-sm font-medium text-ink mb-1">
                  {t.profile.state}
                </label>
                <select
                  id="prof-state"
                  value={state}
                  onChange={(e) => {
                    setState(e.target.value);
                    setDistrict('');
                  }}
                  className="w-full h-11 px-3 rounded-lg border border-border-hairline bg-canvas text-sm text-ink"
                >
                  {statesList.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="prof-dist" className="block text-sm font-medium text-ink mb-1">
                  {t.profile.district}
                </label>
                <select
                  id="prof-dist"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-border-hairline bg-canvas text-sm text-ink"
                >
                  <option value="">{t.grievance.selectDistrict}</option>
                  {districtsList.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="prof-soc" className="block text-sm font-medium text-ink mb-1">
                {t.profile.society}
              </label>
              <input
                id="prof-soc"
                type="text"
                value={societyName}
                onChange={(e) => setSocietyName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-lg border border-border-hairline bg-canvas text-sm text-ink"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="h-11 px-5 rounded-lg bg-forest text-white text-sm font-medium hover:bg-forest-hover transition-colors"
              >
                {t.profile.saveProfile}
              </button>
              {savedToast && (
                <span className="text-xs font-medium text-forest">{t.profile.savedMessage}</span>
              )}
            </div>
          </form>

          <div className="pt-5 border-t border-border-hairline">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="font-display text-lg font-semibold text-ink">
                {t.profile.recentGrievances}
              </h3>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToGrievance();
                }}
                className="text-xs font-medium text-forest hover:underline"
              >
                {t.nav.grievance}
              </button>
            </div>
            {grievances.length === 0 ? (
              <p className="text-sm text-ink-subtle">{t.profile.noGrievances}</p>
            ) : (
              <div className="divide-y divide-border-hairline">
                {grievances.slice(0, 5).map((g) => (
                  <div key={g.referenceId} className="py-2.5">
                    <p className="font-mono text-xs font-medium text-forest tabular-nums">
                      {g.referenceId}
                    </p>
                    <p className="text-sm text-ink mt-0.5">{t.grievance.categories[g.category]}</p>
                    <p className="text-xs text-ink-subtle">{g.submittedAt}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
