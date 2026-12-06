interface WindCompassSvgProps {
  directionDeg: number;
  speedKmh: number;
  gustsKmh: number;
  unitLabel: string;
}

export function WindCompassSvg({directionDeg, speedKmh, gustsKmh, unitLabel}: WindCompassSvgProps) {
  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 96 96" className="h-20 w-20 shrink-0" role="img" aria-label={`Wind direction ${directionDeg}°`}>
        <circle
          cx="48"
          cy="48"
          r="42"
          fill="none"
          stroke="currentColor"
          className="text-slate-200 dark:text-slate-700"
          strokeWidth="1.5"
        />
        <circle
          cx="48"
          cy="48"
          r="32"
          fill="none"
          stroke="currentColor"
          strokeDasharray="2 3"
          className="text-slate-200 dark:text-slate-800"
          strokeWidth="1"
        />
        <text x="48" y="15" textAnchor="middle" className="fill-slate-400 font-mono text-[8px] font-semibold">
          N
        </text>
        <text x="84" y="51" textAnchor="middle" className="fill-slate-400 font-mono text-[8px] font-semibold">
          E
        </text>
        <text x="48" y="88" textAnchor="middle" className="fill-slate-400 font-mono text-[8px] font-semibold">
          S
        </text>
        <text x="12" y="51" textAnchor="middle" className="fill-slate-400 font-mono text-[8px] font-semibold">
          W
        </text>

        <g transform={`rotate(${directionDeg} 48 48)`}>
          <polygon points="48,17 53,48 48,43 43,48" className="fill-blue-700 dark:fill-blue-400" />
          <line x1="48" y1="43" x2="48" y2="75" stroke="currentColor" className="text-slate-400" strokeWidth="1.5" />
        </g>
        <circle cx="48" cy="48" r="3.5" className="fill-[#08142b] dark:fill-white" />
      </svg>

      <div className="min-w-0 space-y-1">
        <div className="font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-white">
          {Math.round(speedKmh)} {unitLabel}
        </div>
        <div className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
          Max: {Math.round(gustsKmh)} {unitLabel} · {Math.round(directionDeg)}°
        </div>
      </div>
    </div>
  );
}
