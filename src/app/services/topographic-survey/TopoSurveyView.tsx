'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import ServicePage from '../ServicePage';
import { TOPO_SCOPE_STORAGE_KEY } from '@/lib/topo-scope';

// All visible copy lives in src/lib/i18n.tsx (topo.*). Source: Topographic-Survey-Content.docx (2026-12-17).
// Photos are existing site assets only (credited on /credits/ under Survey Services).
const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

const TYPE_PHOTOS: Record<number, { src: string; credit: string }> = {
  2: { src: '/images/details/surveys/gps-gis-mapping.jpg', credit: 'Photo: SweetCanadianMullet, CC BY 4.0, via Wikimedia Commons' },
  3: { src: '/images/details/surveys/aerial-topographic-surveys.jpg', credit: 'Photo: U.S. Air Force photo by Tech. Sgt. Nicolas Erwin, Public domain, via Wikimedia Commons' },
  5: { src: '/images/details/surveys/as-built-verification.jpg', credit: 'Photo: Dr. Schorsch, CC BY-SA 3.0, via Wikimedia Commons' },
};

const SOFTWARE = ['AutoCAD Civil 3D', 'Leica Infinity', 'Trimble Business Center', 'Autodesk AutoCAD', 'ArcGIS', 'QGIS', 'Pix4D', 'Agisoft Metashape', 'Global Mapper'];

const SECTIONS = [
  ['topo-types', 'topo.types.title'],
  ['topo-scope', 'topo.scope.title'],
  ['topo-specialized', 'topo.special.title'],
  ['topo-equipment', 'topo.equip.title'],
  ['topo-software', 'topo.software.title'],
  ['topo-deliverables', 'topo.deliv.title'],
  ['topo-coordinates', 'topo.crs.title'],
  ['topo-scope-request', 'topo.need.title'],
] as const;

const NEED_GROUPS: { key: string; count: number }[] = [
  { key: 'topo.need.g1', count: 6 },
  { key: 'topo.need.g2', count: 4 },
  { key: 'topo.need.g3', count: 4 },
];


function Check() {
  return (
    <svg className="h-4 w-4 mt-0.5 shrink-0 text-atlas-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );
}

function SectionTitle({ id, k }: { id: string; k: string }) {
  const { t, lang } = useLanguage();
  return (
    <h2 id={id} className="scroll-mt-28 text-2xl md:text-3xl font-black" style={{ fontFamily: lang === 'ar' ? "'Noto Sans Arabic', sans-serif" : "'Space Grotesk', sans-serif" }}>
      {t(k)}
    </h2>
  );
}

function ScopeRequest() {
  const { t } = useLanguage();
  const [picked, setPicked] = useState<Record<string, number[]>>({});

  const toggle = (g: string, i: number) =>
    setPicked((p) => {
      const cur = p[g] || [];
      return { ...p, [g]: cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i] };
    });

  const onSend = () => {
    const lines = NEED_GROUPS.map(({ key }) => {
      const sel = (picked[key] || []).sort((a, b) => a - b).map((i) => t(`${key}.${i}`));
      return sel.length ? `${t(key)}: ${sel.join('; ')}` : '';
    }).filter(Boolean);
    try {
      sessionStorage.setItem(TOPO_SCOPE_STORAGE_KEY, [t('topo.need.prefix'), ...lines].join('\n'));
    } catch {
      /* storage blocked: the link still opens the contact form */
    }
  };

  return (
    <div className="rounded-2xl border border-atlas-500/20 bg-white/[0.02] p-6 md:p-8">
      <p className="text-gray-400">{t('topo.need.intro')}</p>
      <div className="mt-6 grid gap-8 md:grid-cols-3">
        {NEED_GROUPS.map(({ key, count }) => (
          <fieldset key={key} className="min-w-0">
            <legend className="text-sm font-bold text-atlas-400 mb-3">{t(key)}</legend>
            <div className="space-y-2">
              {range(count).map((i) => {
                const on = (picked[key] || []).includes(i);
                return (
                  <label key={i} className={`flex items-start gap-3 rounded-xl border px-3 py-2.5 text-sm cursor-pointer transition-colors ${on ? 'border-atlas-500/60 bg-white/5 text-gray-200' : 'border-white/10 text-gray-400 hover:border-white/20'}`}>
                    <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-atlas-500" checked={on} onChange={() => toggle(key, i)} data-topo-option={`${key}.${i}`} />
                    <span className="min-w-0">{t(`${key}.${i}`)}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a href="/#contact" onClick={onSend} data-topo-cta className="inline-flex justify-center items-center gap-2 rounded-full bg-atlas-600 px-6 py-3 text-sm font-semibold text-white hover:bg-atlas-500 transition-all hover:-translate-y-0.5">
          {t('topo.need.cta')}
          <svg className="h-4 w-4 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </a>
        <p className="text-xs text-gray-500">{t('topo.need.hint')}</p>
      </div>
    </div>
  );
}

function TopoContent() {
  const { t } = useLanguage();
  const cell = 'px-4 py-3 align-top text-start';
  return (
    <div className="space-y-20" data-topo-page>
      {/* On this page */}
      <nav aria-label={t('topo.onThisPage')} className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-atlas-400">{t('topo.onThisPage')}</p>
        <ol className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          {SECTIONS.map(([id, k], n) => (
            <li key={id}><a href={`#${id}`} className="text-gray-300 hover:text-atlas-400 transition-colors"><bdi>{n + 1}.</bdi> {t(k)}</a></li>
          ))}
        </ol>
      </nav>

      {/* 1. Main types */}
      <section>
        <SectionTitle id="topo-types" k="topo.types.title" />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {range(6).map((i) => {
            const photo = TYPE_PHOTOS[i];
            return (
              <article key={i} className="flex flex-col rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden">
                {photo && (
                  <figure>
                    <img src={photo.src} alt={t(`topo.type.${i}.name`)} loading="lazy" className="h-44 w-full object-cover" />
                    <figcaption className="px-6 pt-2 text-[10px] text-gray-500" dir="ltr">{photo.credit}</figcaption>
                  </figure>
                )}
                <div className="p-6">
                  <span className="text-xs font-bold text-atlas-500"><bdi>{String(i).padStart(2, '0')}</bdi></span>
                  <h3 className="mt-1 text-lg font-bold text-atlas-400">{t(`topo.type.${i}.name`)}</h3>
                  <p className="mt-2 text-sm text-gray-400 leading-relaxed">{t(`topo.type.${i}.desc`)}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. Detailed scope table */}
      <section>
        <SectionTitle id="topo-scope" k="topo.scope.title" />
        <div className="mt-8 overflow-x-auto rounded-2xl border border-white/5">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-gray-200">
              <tr>
                <th scope="col" className={`${cell} w-14`}>{t('topo.scope.no')}</th>
                <th scope="col" className={cell}>{t('topo.scope.activity')}</th>
                <th scope="col" className={cell}>{t('topo.scope.details')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {range(16).map((i) => (
                <tr key={i} className="hover:bg-white/[0.04]">
                  <td className={`${cell} text-atlas-400 font-semibold`}><bdi>{i}</bdi></td>
                  <th scope="row" className={`${cell} font-semibold text-gray-200`}>{t(`topo.scope.${i}.a`)}</th>
                  <td className={`${cell} text-gray-400`}>{t(`topo.scope.${i}.d`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Specialized */}
      <section>
        <SectionTitle id="topo-specialized" k="topo.special.title" />
        <p className="mt-3 text-gray-400">{t('topo.special.intro')}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {range(5).map((i) => (
            <article key={i} className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 hover:border-atlas-500/20 transition-colors">
              <h3 className="text-lg font-bold text-atlas-400">{t(`topo.special.${i}.name`)}</h3>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">{t(`topo.special.${i}.desc`)}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Equipment + 5. Software */}
      <div className="grid gap-12 lg:grid-cols-2">
        <section className="min-w-0">
          <SectionTitle id="topo-equipment" k="topo.equip.title" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {range(6).map((i) => (
              <li key={i} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <p className="font-semibold text-gray-200">{t(`topo.equip.${i}.name`)}</p>
                <p className="mt-1 text-sm text-gray-400">{t(`topo.equip.${i}.desc`)}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="min-w-0">
          <SectionTitle id="topo-software" k="topo.software.title" />
          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/5">
            <table className="w-full text-sm">
              <thead className="bg-white/5 text-gray-200">
                <tr>
                  <th scope="col" className={cell}>{t('topo.software.col1')}</th>
                  <th scope="col" className={cell}>{t('topo.software.col2')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {SOFTWARE.map((name, n) => (
                  <tr key={name} className="hover:bg-white/[0.04]">
                    <th scope="row" className={`${cell} font-semibold text-gray-200 whitespace-nowrap`}><bdi dir="ltr">{name}</bdi></th>
                    <td className={`${cell} text-gray-400`}>{t(`topo.software.${n + 1}`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* 6. Deliverables */}
      <section>
        <SectionTitle id="topo-deliverables" k="topo.deliv.title" />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {range(12).map((i) => (
            <li key={i} className="flex items-start gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-4 text-sm text-gray-300">
              <Check />
              <span className="min-w-0">{t(`topo.deliv.${i}`)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 7. Coordinate systems */}
      <section>
        <SectionTitle id="topo-coordinates" k="topo.crs.title" />
        <p className="mt-3 text-gray-400 max-w-3xl">{t('topo.crs.intro')}</p>
        <dl className="mt-8 divide-y divide-white/5 rounded-2xl border border-white/5 bg-white/[0.02]">
          {range(5).map((i) => (
            <div key={i} className="grid gap-1 px-6 py-4 sm:grid-cols-[12rem_1fr]">
              <dt className="font-semibold text-gray-200">{t(`topo.crs.${i}.k`)}</dt>
              <dd className="text-sm text-gray-400">{t(`topo.crs.${i}.v`)}</dd>
            </div>
          ))}
        </dl>
        <p role="note" className="mt-4 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200" data-topo-warning>
          <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /></svg>
          <span className="min-w-0">{t('topo.crs.warning')}</span>
        </p>
      </section>

      {/* 8. Which scope do you need */}
      <section>
        <SectionTitle id="topo-scope-request" k="topo.need.title" />
        <div className="mt-8">
          <ScopeRequest />
        </div>
      </section>
    </div>
  );
}

export default function TopoSurveyView() {
  const { t } = useLanguage();
  return (
    <ServicePage
      title={t('topo.title')}
      subtitle={t('topo.subtitle')}
      heroImage="/images/about-surveyor.jpeg"
      description={[]}
      capabilities={[]}
    >
      <TopoContent />
    </ServicePage>
  );
}
