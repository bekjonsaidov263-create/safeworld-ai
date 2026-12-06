import type {Language, WeatherHourlyItem} from '../types/safety';

interface HourlyWeatherChartProps {
  hourly: WeatherHourlyItem[];
  language: Language;
  precipLabel: string;
}

export function HourlyWeatherChart({hourly, language, precipLabel}: HourlyWeatherChartProps) {
  const items = hourly.slice(0, 10);
  if (items.length < 2) return null;

  const locale = language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en-US';
  const temps = items.map((d) => d.temperature);
  const minT = Math.min(...temps);
  const maxT = Math.max(...temps);
  const rangeT = Math.max(2, maxT - minT);

  const width = 640;
  const height = 168;
  const padX = 28;
  const padTop = 28;
  const padBottom = 34;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const points = items.map((item, idx) => {
    const x = padX + (idx / (items.length - 1)) * plotW;
    const norm = (item.temperature - minT) / rangeT;
    const y = padTop + (1 - norm) * (plotH * 0.72) + plotH * 0.08;
    return {x, y, item};
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(height - padBottom).toFixed(1)} L ${points[0].x.toFixed(1)} ${(height - padBottom).toFixed(1)} Z`;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-44 w-full min-w-[480px]"
        role="img"
        aria-label="12-hour temperature and precipitation probability chart"
      >
        <defs>
          <linearGradient id="tempAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Subtle horizontal baseline */}
        <line
          x1={padX}
          y1={height - padBottom}
          x2={width - padX}
          y2={height - padBottom}
          stroke="currentColor"
          className="text-slate-200 dark:text-slate-800"
          strokeWidth="1"
        />

        {/* Precipitation probability subtle bars at bottom */}
        {points.map(({x, item}) => {
          const barH = Math.max(2, (item.precipitationProbability / 100) * 26);
          return (
            <rect
              key={`bar-${item.time}`}
              x={x - 6}
              y={height - padBottom - barH}
              width={12}
              height={barH}
              rx={2}
              className="fill-blue-500/20 dark:fill-blue-400/25"
            />
          );
        })}

        {/* Area & Temperature Line */}
        <path d={areaPath} fill="url(#tempAreaGrad)" />
        <path
          d={linePath}
          fill="none"
          stroke="#1d4ed8"
          className="dark:stroke-blue-400"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Points, Temp Values & Time Axis */}
        {points.map(({x, y, item}) => {
          const timeLabel = new Date(item.time).toLocaleTimeString(locale, {
            hour: '2-digit',
            minute: '2-digit',
          });
          return (
            <g key={item.time}>
              <circle
                cx={x}
                cy={y}
                r={3.5}
                className="fill-white stroke-blue-700 dark:fill-[#08142b] dark:stroke-blue-400"
                strokeWidth="2"
              />
              <text
                x={x}
                y={y - 10}
                textAnchor="middle"
                className="fill-slate-900 font-mono text-[11px] font-semibold tabular-nums dark:fill-slate-100"
              >
                {Math.round(item.temperature)}°
              </text>
              <text
                x={x}
                y={height - 12}
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[10px] tabular-nums dark:fill-slate-400"
              >
                {timeLabel}
              </text>
              {item.precipitationProbability > 0 && (
                <title>{`${timeLabel}: ${Math.round(item.temperature)}°C · ${precipLabel}: ${Math.round(item.precipitationProbability)}%`}</title>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
