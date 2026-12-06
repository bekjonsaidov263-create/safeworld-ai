import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  CloudRain,
  Flame,
  PhoneCall,
  ShieldAlert,
  Snowflake,
  Sun,
  Wind,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {EMERGENCY_GUIDES_BY_LANG, GUIDE_ORDER} from '../data/guidesData';
import {getGuideVisual} from '../data/visualAssets';
import type {Translations} from '../i18n/translations';
import type {EmergencyGuideId, Language} from '../types/safety';
import {EventImage} from './EventImage';

interface GuidesViewProps {
  language: Language;
  t: Translations;
  activeGuideId: EmergencyGuideId;
  onSelectGuide: (id: EmergencyGuideId) => void;
}

const CHECKLIST_STORAGE_KEY = 'safeworld_guide_checklist_v1';

function getHazardIcon(id: EmergencyGuideId) {
  switch (id) {
    case 'earthquakes':
      return Activity;
    case 'floods':
      return CloudRain;
    case 'fires':
      return Flame;
    case 'winds':
      return Wind;
    case 'heat':
      return Sun;
    case 'cold':
      return Snowflake;
  }
}

function getGuideImageKind(id: EmergencyGuideId): 'earthquake' | 'rain' | 'fire' | 'wind' | 'sun' | 'snow' {
  switch (id) {
    case 'earthquakes':
      return 'earthquake';
    case 'floods':
      return 'rain';
    case 'fires':
      return 'fire';
    case 'winds':
      return 'wind';
    case 'heat':
      return 'sun';
    case 'cold':
      return 'snow';
  }
}

export function GuidesView({language, t, activeGuideId, onSelectGuide}: GuidesViewProps) {
  const guides = EMERGENCY_GUIDES_BY_LANG[language];
  const currentGuide = guides[activeGuideId];
  const ActiveIcon = getHazardIcon(activeGuideId);

  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedSteps));
  }, [checkedSteps]);

  const toggleStep = (key: string) => {
    setCheckedSteps((prev) => ({...prev, [key]: !prev[key]}));
  };

  const completedCount = currentGuide.before.filter((_, idx) => checkedSteps[`${activeGuideId}-${idx}`]).length;

  const contacts = [
    {code: '112', labelUz: 'Yagona shoshilinch xizmat', labelRu: 'Единый экстренный номер', labelEn: 'Universal Emergency'},
    {code: '101', labelUz: "Yong'in xavfsizligi", labelRu: 'Пожарная служба', labelEn: 'Fire Department'},
    {code: '102', labelUz: 'Ichki ishlar (Politsiya)', labelRu: 'Полиция / Милиция', labelEn: 'Police'},
    {code: '103', labelUz: 'Tez tibbiy yordam', labelRu: 'Скорая медицинская помощь', labelEn: 'Ambulance'},
    {code: '104', labelUz: 'Gaz avariya xizmati', labelRu: 'Аварийная газовая служба', labelEn: 'Gas Emergency'},
    {code: '1050', labelUz: 'FVV Qutqaruv xizmati', labelRu: 'Служба спасения МЧС', labelEn: 'Rescue Service'},
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
        <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">{t.guides.title}</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.guides.subtitle}</p>
      </section>

      {/* Master-Detail Guides Layout with Hazard Photography */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <aside className="space-y-2.5 lg:col-span-4">
          {GUIDE_ORDER.map((id) => {
            const Icon = getHazardIcon(id);
            const active = id === activeGuideId;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectGuide(id)}
                className={`flex w-full items-center gap-3.5 rounded-2xl border p-3 text-left transition-colors ${
                  active
                    ? 'border-[#08142B] bg-[#08142B] text-white dark:border-blue-500 dark:bg-blue-600'
                    : 'border-slate-200 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0A1529] dark:text-slate-100 dark:hover:bg-[#0F1E38]'
                }`}
              >
                <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[#08142B]">
                  <EventImage
                    src={getGuideVisual(id)}
                    alt={guides[id].title}
                    kind={getGuideImageKind(id)}
                    className="h-full w-full"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-sm font-semibold">
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{guides[id].title}</span>
                  </div>
                  <p className={`mt-0.5 line-clamp-2 text-xs ${active ? 'text-slate-200' : 'text-slate-500 dark:text-slate-400'}`}>
                    {guides[id].summary}
                  </p>
                </div>
              </button>
            );
          })}
        </aside>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0A1529] lg:col-span-8">
          {/* Hero Visual Banner for Selected Hazard */}
          <div className="relative h-52 w-full overflow-hidden bg-[#08142B] sm:h-60">
            <EventImage
              src={getGuideVisual(activeGuideId)}
              alt={currentGuide.title}
              kind={getGuideImageKind(activeGuideId)}
              className="h-full w-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/95 via-[#050B18]/45 to-transparent" />
            <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-end justify-between gap-4 p-6 text-white">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 text-xs text-blue-200">
                  <ActiveIcon className="h-4 w-4" />
                  <span>SafeWorld AI · {t.nav.guides}</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold">{currentGuide.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">{currentGuide.summary}</p>
              </div>
              <div className="text-right text-xs text-slate-200">
                <div>{t.guides.checklistProgress}</div>
                <div className="mt-0.5 font-mono text-base font-bold tabular-nums text-white">
                  {completedCount} / {currentGuide.before.length}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 p-6">
            {/* Interactive Before Checklist */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{t.guides.beforeTitle}</h3>
              <div className="mt-3 space-y-2">
                {currentGuide.before.map((step, i) => {
                  const key = `${activeGuideId}-${i}`;
                  const checked = Boolean(checkedSteps[key]);
                  return (
                    <label
                      key={key}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                        checked
                          ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                          : 'border-slate-200 bg-[#F6F8FC] hover:bg-slate-100/70 dark:border-slate-800 dark:bg-[#071021] dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleStep(key)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600"
                      />
                      <span
                        className={`text-sm leading-relaxed ${checked ? 'text-slate-500 line-through dark:text-slate-400' : 'text-slate-800 dark:text-slate-200'}`}
                      >
                        {step}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* During & After Two-Column Split */}
            <div className="grid grid-cols-1 gap-6 border-t border-slate-100 pt-5 md:grid-cols-2 dark:border-slate-800">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{t.guides.duringTitle}</h3>
                <ul className="mt-3 space-y-2.5">
                  {currentGuide.during.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      <ShieldAlert className="mt-1 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{t.guides.afterTitle}</h3>
                <ul className="mt-3 space-y-2.5">
                  {currentGuide.after.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Critical Warnings */}
            <div className="rounded-xl border border-red-200 bg-red-50/60 p-5 dark:border-red-900/50 dark:bg-red-950/30">
              <div className="flex items-center gap-2 text-sm font-semibold text-red-900 dark:text-red-200">
                <AlertTriangle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                <span>{t.guides.warningsTitle}</span>
              </div>
              <ul className="mt-2.5 space-y-1.5">
                {currentGuide.warnings.map((warn, idx) => (
                  <li key={idx} className="text-sm leading-relaxed text-red-900/90 dark:text-red-200/90">
                    • {warn}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* Emergency Contacts Strip */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <PhoneCall className="h-4 w-4 text-[#08142B] dark:text-blue-400" />
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              {t.guides.emergencyContactsTitle}
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">{t.guides.emergencyContactsNote}</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {contacts.map((c) => (
            <div
              key={c.code}
              className="rounded-xl border border-slate-200 bg-[#F6F8FC] p-3.5 dark:border-slate-800 dark:bg-[#071021]"
            >
              <div className="font-mono text-lg font-bold text-[#08142B] tabular-nums dark:text-blue-400">{c.code}</div>
              <div className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                {language === 'uz' ? c.labelUz : language === 'ru' ? c.labelRu : c.labelEn}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
