'use client';

import { useLanguage } from '@/lib/i18n';

// Registration facts verified from the CR, VAT and National Address certificates (2026-12-17).
// Public company data only: no personal IDs, owner or manager details.
export const COMPANY = {
  cr: '7055633494',
  vat: '315181165300003',
  shortAddress: 'EAGA3779',
};

/** Compact one-block line for every footer. */
export function CompanyRegistrationFooter() {
  const { t } = useLanguage();
  return (
    <div className="mt-6 border-t border-white/5 pt-6 text-center text-[11px] leading-relaxed text-gray-500" data-company-registration="footer">
      <p className="font-semibold text-gray-400">{t('company.legalName')}</p>
      <p className="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-1">
        <span>{t('company.cr')}: <bdi dir="ltr">{COMPANY.cr}</bdi></span>
        <span>{t('company.vat')}: <bdi dir="ltr">{COMPANY.vat}</bdi></span>
        <span>{t('company.shortAddress')}: <bdi dir="ltr">{COMPANY.shortAddress}</bdi></span>
      </p>
      <p className="mt-1 break-words">{t('company.nationalAddressValue')}</p>
    </div>
  );
}

/** Full block for the contact section (the national address itself is the contact block's Address row just above). */
export function CompanyRegistrationCard() {
  const { t } = useLanguage();
  const rows: [string, React.ReactNode][] = [
    [t('company.legalNameLabel'), t('company.legalName')],
    [t('company.cr'), <bdi key="cr" dir="ltr">{COMPANY.cr}</bdi>],
    [t('company.vat'), <bdi key="vat" dir="ltr">{COMPANY.vat}</bdi>],
    [t('company.shortAddress'), <bdi key="sa" dir="ltr">{COMPANY.shortAddress}</bdi>],
  ];
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6" data-company-registration="card">
      <p className="font-semibold text-sm text-atlas-400">{t('company.heading')}</p>
      <dl className="mt-4 space-y-3 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 sm:grid-cols-[10rem_1fr]">
            <dt className="text-gray-500">{k}</dt>
            <dd className="text-gray-300 break-words">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
