import { AlertCircle, Check, Copy, FileUp, Trash2, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { STATES_AND_DISTRICTS } from '../data/content';
import { UI_STRINGS } from '../data/translations';
import type { GrievanceCategory, GrievanceRecord, Language, UserProfile } from '../types';

interface GrievanceSectionProps {
  language: Language;
  grievances: GrievanceRecord[];
  profile: UserProfile;
  onAddGrievance: (record: GrievanceRecord) => void;
  onDeleteGrievance: (refId: string) => void;
}

const CATEGORY_ORDER: GrievanceCategory[] = [
  'loan',
  'membership',
  'management',
  'insurance',
  'schemes',
  'irregularities',
  'other',
];

function generateReferenceId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `SHK-${new Date().getFullYear()}-${suffix}`;
}

export function GrievanceSection({
  language,
  grievances,
  profile,
  onAddGrievance,
  onDeleteGrievance,
}: GrievanceSectionProps) {
  const t = UI_STRINGS[language];
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [fullName, setFullName] = useState(profile.fullName || '');
  const [mobile, setMobile] = useState('');
  const [state, setState] = useState(profile.state || 'Karnataka');
  const [district, setDistrict] = useState(profile.district || '');
  const [societyName, setSocietyName] = useState(profile.societyName || '');
  const [category, setCategory] = useState<GrievanceCategory>('loan');
  const [description, setDescription] = useState('');
  const [attachment, setAttachment] = useState<{ name: string; size: number } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<GrievanceRecord | null>(null);
  const [copiedRef, setCopiedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!fullName && profile.fullName) setFullName(profile.fullName);
    if (!societyName && profile.societyName) setSocietyName(profile.societyName);
    if (profile.state && state === 'Karnataka' && !district && profile.district) {
      setState(profile.state);
      setDistrict(profile.district);
    }
  }, [profile]);

  const statesList = Object.keys(STATES_AND_DISTRICTS);
  const districtsList = state ? STATES_AND_DISTRICTS[state] || [] : [];

  const handleStateChange = (nextState: string) => {
    setState(nextState);
    setDistrict('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setFileError('File exceeds 5 MB limit. Please choose a smaller document.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setAttachment({ name: file.name, size: file.size });
  };

  const handleRemoveFile = () => {
    setAttachment(null);
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = t.grievance.validationName;
    if (!/^[6-9]\d{9}$/.test(mobile.trim())) nextErrors.mobile = t.grievance.validationMobile;
    if (!state) nextErrors.state = t.grievance.validationState;
    if (!district) nextErrors.district = t.grievance.validationDistrict;
    if (!societyName.trim()) nextErrors.societyName = t.grievance.validationSociety;
    if (description.trim().length < 20) nextErrors.description = t.grievance.validationDescription;

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const record: GrievanceRecord = {
      referenceId: generateReferenceId(),
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      state,
      district,
      societyName: societyName.trim(),
      category,
      description: description.trim(),
      attachmentName: attachment?.name,
      attachmentSize: attachment?.size,
      submittedAt: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'Logged (Prototype Demo)',
    };

    onAddGrievance(record);
    setSubmittedRecord(record);
    setMobile('');
    setDescription('');
    handleRemoveFile();
    setErrors({});
  };

  const handleCopyRef = async (refId: string) => {
    try {
      await navigator.clipboard.writeText(refId);
      setCopiedRef(refId);
      window.setTimeout(() => setCopiedRef((prev) => (prev === refId ? null : prev)), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-2xl mb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
          {t.grievance.heading}
        </h1>
        <p className="mt-2.5 text-[15px] text-ink-muted leading-relaxed">
          {t.grievance.subtitle}
        </p>
      </div>

      {/* Prototype Demonstration Notice */}
      <div className="mb-8 p-4 rounded-xl border border-border-hairline bg-surface-muted flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-forest shrink-0 mt-0.5" strokeWidth={1.75} />
        <div>
          <p className="text-sm font-semibold text-ink">{t.grievance.demoBannerTitle}</p>
          <p className="text-sm text-ink-muted leading-relaxed mt-0.5">
            {t.grievance.demoBannerBody}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-8 items-start">
        {/* Form or Confirmation */}
        <div className="bg-surface border border-border-hairline rounded-xl p-5 sm:p-7">
          {submittedRecord ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-forest-soft text-forest flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" strokeWidth={2} />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    {t.grievance.successTitle}
                  </h2>
                  <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                    {t.grievance.successBody}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-canvas border border-border-hairline flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-ink-subtle">{t.grievance.referenceLabel}</p>
                  <p className="font-mono text-xl font-medium text-forest tabular-nums mt-0.5">
                    {submittedRecord.referenceId}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyRef(submittedRecord.referenceId)}
                  className="h-10 px-3.5 rounded-lg border border-border-hairline bg-surface text-xs font-medium text-ink hover:bg-surface-muted transition-colors flex items-center gap-1.5"
                >
                  {copiedRef === submittedRecord.referenceId ? (
                    <>
                      <Check className="w-4 h-4 text-forest" strokeWidth={1.75} />
                      <span>{t.chat.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" strokeWidth={1.75} />
                      <span>{t.grievance.copyRef}</span>
                    </>
                  )}
                </button>
              </div>

              <dl className="divide-y divide-border-hairline text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">{t.grievance.fullName}</dt>
                  <dd className="text-ink font-medium text-right">{submittedRecord.fullName}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">{t.grievance.societyName}</dt>
                  <dd className="text-ink font-medium text-right">{submittedRecord.societyName}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">{t.grievance.category}</dt>
                  <dd className="text-ink font-medium text-right">
                    {t.grievance.categories[submittedRecord.category]}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">{t.grievance.state} / {t.grievance.district}</dt>
                  <dd className="text-ink font-medium text-right">
                    {submittedRecord.district}, {submittedRecord.state}
                  </dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">{t.grievance.submittedOnLabel}</dt>
                  <dd className="text-ink font-medium tabular-nums text-right">
                    {submittedRecord.submittedAt}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                className="h-11 px-5 rounded-lg bg-forest text-white text-sm font-medium hover:bg-forest-hover transition-colors"
              >
                {t.grievance.submitAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <h2 className="font-display text-xl font-semibold text-ink border-b border-border-hairline pb-3">
                {t.grievance.formTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="grv-name" className="block text-sm font-medium text-ink mb-1.5">
                    {t.grievance.fullName} *
                  </label>
                  <input
                    id="grv-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.grievance.fullNamePlaceholder}
                    className="w-full h-11 px-3.5 rounded-lg border border-border-hairline bg-canvas text-sm text-ink placeholder:text-ink-subtle focus-visible:border-forest focus-visible:bg-surface"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="grv-mobile" className="block text-sm font-medium text-ink mb-1.5">
                    {t.grievance.mobile} *
                  </label>
                  <input
                    id="grv-mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder={t.grievance.mobilePlaceholder}
                    className="w-full h-11 px-3.5 rounded-lg border border-border-hairline bg-canvas text-sm text-ink tabular-nums placeholder:text-ink-subtle focus-visible:border-forest focus-visible:bg-surface"
                  />
                  {errors.mobile && (
                    <p className="mt-1 text-xs text-red-700">{errors.mobile}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="grv-state" className="block text-sm font-medium text-ink mb-1.5">
                    {t.grievance.state} *
                  </label>
                  <select
                    id="grv-state"
                    value={state}
                    onChange={(e) => handleStateChange(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-border-hairline bg-canvas text-sm text-ink focus-visible:border-forest focus-visible:bg-surface"
                  >
                    <option value="">{t.grievance.selectState}</option>
                    {statesList.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  {errors.state && <p className="mt-1 text-xs text-red-700">{errors.state}</p>}
                </div>

                <div>
                  <label htmlFor="grv-district" className="block text-sm font-medium text-ink mb-1.5">
                    {t.grievance.district} *
                  </label>
                  <select
                    id="grv-district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    disabled={!state}
                    className="w-full h-11 px-3 rounded-lg border border-border-hairline bg-canvas text-sm text-ink focus-visible:border-forest focus-visible:bg-surface disabled:opacity-60"
                  >
                    <option value="">{t.grievance.selectDistrict}</option>
                    {districtsList.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  {errors.district && (
                    <p className="mt-1 text-xs text-red-700">{errors.district}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="grv-society" className="block text-sm font-medium text-ink mb-1.5">
                    {t.grievance.societyName} *
                  </label>
                  <input
                    id="grv-society"
                    type="text"
                    value={societyName}
                    onChange={(e) => setSocietyName(e.target.value)}
                    placeholder={t.grievance.societyPlaceholder}
                    className="w-full h-11 px-3.5 rounded-lg border border-border-hairline bg-canvas text-sm text-ink placeholder:text-ink-subtle focus-visible:border-forest focus-visible:bg-surface"
                  />
                  {errors.societyName && (
                    <p className="mt-1 text-xs text-red-700">{errors.societyName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="grv-category" className="block text-sm font-medium text-ink mb-1.5">
                    {t.grievance.category} *
                  </label>
                  <select
                    id="grv-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as GrievanceCategory)}
                    className="w-full h-11 px-3 rounded-lg border border-border-hairline bg-canvas text-sm text-ink focus-visible:border-forest focus-visible:bg-surface"
                  >
                    {CATEGORY_ORDER.map((cat) => (
                      <option key={cat} value={cat}>
                        {t.grievance.categories[cat]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="grv-desc" className="block text-sm font-medium text-ink mb-1.5">
                  {t.grievance.description} *
                </label>
                <textarea
                  id="grv-desc"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t.grievance.descriptionPlaceholder}
                  className="w-full p-3.5 rounded-lg border border-border-hairline bg-canvas text-sm text-ink placeholder:text-ink-subtle focus-visible:border-forest focus-visible:bg-surface resize-y"
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-red-700">{errors.description}</p>
                )}
              </div>

              <div>
                <label htmlFor="grv-file" className="block text-sm font-medium text-ink mb-1.5">
                  {t.grievance.attachment}
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label
                    htmlFor="grv-file"
                    className="h-11 px-4 rounded-lg border border-border-hairline bg-canvas hover:bg-surface-muted text-sm font-medium text-ink inline-flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <FileUp className="w-4 h-4 text-forest" strokeWidth={1.75} />
                    <span>{attachment ? attachment.name : 'Choose file'}</span>
                  </label>
                  <input
                    ref={fileInputRef}
                    id="grv-file"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  {attachment && (
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      className="h-9 px-2.5 rounded-lg text-xs font-medium text-ink-muted hover:text-ink inline-flex items-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>{t.grievance.removeFile}</span>
                    </button>
                  )}
                </div>
                <p className="mt-1.5 text-xs text-ink-subtle">{t.grievance.attachmentHint}</p>
                {fileError && <p className="mt-1 text-xs text-red-700">{fileError}</p>}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto h-12 px-6 rounded-lg bg-forest text-white text-sm font-medium hover:bg-forest-hover active:scale-[0.99] transition-all duration-150"
              >
                {t.grievance.submit}
              </button>
            </form>
          )}
        </div>

        {/* Right column: Official Escalation Route + Saved Demo History */}
        <div className="space-y-6">
          <div className="bg-surface border border-border-hairline rounded-xl p-5">
            <h2 className="font-display text-lg font-semibold text-ink mb-3">
              {t.grievance.escalationTitle}
            </h2>
            <ol className="space-y-3 text-sm text-ink-muted leading-relaxed">
              {t.grievance.escalationSteps.map((step, idx) => (
                <li key={idx} className="pb-3 border-b border-border-hairline last:border-b-0 last:pb-0">
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-surface border border-border-hairline rounded-xl p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="font-display text-lg font-semibold text-ink">
                {t.grievance.historyTitle}
              </h2>
              <span className="text-xs text-ink-subtle tabular-nums">{grievances.length}</span>
            </div>

            {grievances.length === 0 ? (
              <p className="text-sm text-ink-subtle leading-relaxed">{t.grievance.historyEmpty}</p>
            ) : (
              <div className="divide-y divide-border-hairline">
                {grievances.map((item) => (
                  <div key={item.referenceId} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-forest tabular-nums">
                        {item.referenceId}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteGrievance(item.referenceId)}
                        aria-label={t.grievance.deleteRecord}
                        title={t.grievance.deleteRecord}
                        className="p-1 text-ink-subtle hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>
                    </div>
                    <p className="text-sm font-medium text-ink">
                      {t.grievance.categories[item.category]}
                    </p>
                    <p className="text-xs text-ink-subtle">
                      {item.societyName} · {item.district} · {item.submittedAt}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
