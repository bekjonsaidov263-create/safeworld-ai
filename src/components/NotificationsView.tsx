import {AlertTriangle, Bell, ExternalLink, Info, ShieldCheck} from 'lucide-react';
import {useMemo, useState} from 'react';
import type {Translations} from '../i18n/translations';
import type {Language, SafetyNotification, SelectedLocation} from '../types/safety';

interface NotificationsViewProps {
  language: Language;
  t: Translations;
  location: SelectedLocation;
  notifications: SafetyNotification[];
}

export function NotificationsView({language, t, location, notifications}: NotificationsViewProps) {
  const [filter, setFilter] = useState<'all' | 'real' | 'demo'>('all');
  const locale = language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en-US';

  const filtered = useMemo(() => {
    if (filter === 'real') return notifications.filter((n) => !n.isDemo);
    if (filter === 'demo') return notifications.filter((n) => n.isDemo);
    return notifications;
  }, [notifications, filter]);

  const formatTime = (ms: number) =>
    new Intl.DateTimeFormat(locale, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ms));

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0A1529]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {t.notifications.title} — {location.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.notifications.subtitle}</p>
          </div>

          <div className="inline-flex self-start rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-[#071021]">
            {(['all', 'real', 'demo'] as const).map((key) => {
              const label =
                key === 'all'
                  ? t.notifications.filterAll
                  : key === 'real'
                    ? t.notifications.filterReal
                    : t.notifications.filterDemo;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    filter === key
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-[#112240] dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white/80 px-5 py-4 dark:border-slate-800 dark:bg-[#08142B]">
        <div className="flex items-start gap-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
          <div>
            <strong className="font-semibold text-slate-900 dark:text-white">{t.notifications.demoBannerTitle}: </strong>
            {t.notifications.demoBannerBody}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0A1529]">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <Bell className="h-8 w-8 text-slate-400" />
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{t.notifications.emptyState}</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map((item) => {
              const sourceText = item.isDemo
                ? t.notifications.demoSource
                : item.sourceType === 'weather_forecast'
                  ? t.notifications.realWeatherSource
                  : t.notifications.realSeismicSource;

              return (
                <article key={item.id} className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      {item.severity === 'high' ? (
                        <AlertTriangle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                      ) : (
                        <ShieldCheck className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" />
                      )}
                      <span
                        className={`font-semibold ${
                          item.isDemo ? 'text-amber-700 dark:text-amber-400' : 'text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {sourceText}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.locationName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatTime(item.timestamp)}</span>
                    </div>

                    <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.message}</p>
                  </div>

                  {item.linkUrl && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      <span>{t.common.openOriginalSource}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
