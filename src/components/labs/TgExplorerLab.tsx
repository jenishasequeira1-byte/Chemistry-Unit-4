import { useState } from 'react';

interface PolymerThermalData {
  id: string;
  name: string;
  abbr: string;
  tg: number;
  tm: number;
  note: string;
}

const POLYMERS: PolymerThermalData[] = [
  { id: 'pe', name: 'Polyethylene', abbr: 'PE', tg: -125, tm: 137, note: 'Very low Tg keeps PE flexible even in sub-zero cold storage.' },
  { id: 'pi', name: 'Polyisoprene', abbr: 'PI', tg: -73, tm: 28, note: 'Elastomeric at room temperature because 25 °C sits well above Tg (−73 °C).' },
  { id: 'ps', name: 'Polystyrene', abbr: 'PS', tg: 100, tm: 240, note: 'Rigid, glassy plastic at room temperature due to bulky aromatic phenyl rings.' },
  { id: 'pmma', name: 'Polymethyl methacrylate', abbr: 'PMMA', tg: 105, tm: 200, note: 'Hard optical glass substitute (Plexiglass); glassy below 105 °C.' },
  { id: 'ptfe', name: 'Polytetrafluoroethylene', abbr: 'PTFE', tg: 127, tm: 327, note: 'Highest Tg & Tm in the table — excellent thermal resistance (Teflon).' },
];

export function TgExplorerLab() {
  const [polymerId, setPolymerId] = useState('ps');
  const [tempC, setTempC] = useState(25);

  const poly = POLYMERS.find((p) => p.id === polymerId) ?? POLYMERS[0];

  const state =
    tempC < poly.tg
      ? { label: 'Glassy State', desc: 'Stiff, hard, brittle — chain segments locked in place.', color: '#1D4ED8', bg: 'bg-blue-50 border-blue-200 text-blue-900', wiggle: 0.5 }
      : tempC < poly.tm
      ? { label: 'Rubbery State', desc: 'Soft, flexible, tough — segmental chain motion unlocked.', color: '#047857', bg: 'bg-emerald-50 border-emerald-200 text-emerald-900', wiggle: 4 }
      : { label: 'Viscous Liquid', desc: 'Chains slide freely past one another and the polymer flows.', color: '#B45309', bg: 'bg-amber-50 border-amber-200 text-amber-900', wiggle: 9 };

  // Map -150..380°C to SVG x 45..375
  const xForTemp = (t: number) => 45 + ((t - -150) / (380 - -150)) * 330;

  const modulusY = (t: number) => {
    const tg = poly.tg;
    const tm = poly.tm;
    if (t < tg - 14) return 48;
    if (t < tg + 14) {
      const f = (t - (tg - 14)) / 28;
      return 48 + f * 94;
    }
    if (t < tm - 16) return 142;
    if (t < tm + 16) {
      const f = (t - (tm - 16)) / 32;
      return 142 + f * 66;
    }
    return 208;
  };

  const curvePts = Array.from({ length: 120 }, (_, i) => {
    const t = -150 + (i / 119) * 530;
    return `${i === 0 ? 'M' : 'L'} ${xForTemp(t).toFixed(1)} ${modulusY(t).toFixed(1)}`;
  }).join(' ');

  const markerX = xForTemp(tempC);
  const markerY = modulusY(tempC);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-5">
        <div className="border-b border-slate-100 pb-4">
          <h3 className="text-xl font-semibold text-slate-900">Polymer Tg / Tm Thermal State Explorer</h3>
          <p className="text-sm text-slate-500 mt-0.5">Part 2 · p. 6 · Live modulus-vs-temperature curve for all 5 syllabus polymers</p>
        </div>

        {/* Polymer Selector */}
        <div className="flex flex-wrap gap-2">
          {POLYMERS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPolymerId(p.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                p.id === polymerId
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {p.abbr} ({p.tg}/{p.tm} °C)
            </button>
          ))}
        </div>

        {/* Modulus vs Temp SVG */}
        <svg viewBox="0 0 400 250" className="w-full h-auto bg-slate-50 border border-slate-200/80 rounded-xl" aria-label="Stiffness modulus versus temperature graph">
          {/* Shaded regions */}
          <rect x="45" y="28" width={Math.max(0, xForTemp(poly.tg) - 45)} height="192" fill="#DBEAFE" opacity="0.45" />
          <rect x={xForTemp(poly.tg)} y="28" width={Math.max(0, xForTemp(poly.tm) - xForTemp(poly.tg))} height="192" fill="#D1FAE5" opacity="0.45" />
          <rect x={xForTemp(poly.tm)} y="28" width={Math.max(0, 375 - xForTemp(poly.tm))} height="192" fill="#FEF3C7" opacity="0.45" />

          {/* Axes */}
          <line x1="45" y1="220" x2="380" y2="220" stroke="#334155" strokeWidth="1.5" />
          <line x1="45" y1="220" x2="45" y2="24" stroke="#334155" strokeWidth="1.5" />

          {/* Tg & Tm dashed lines */}
          <line x1={xForTemp(poly.tg)} y1="28" x2={xForTemp(poly.tg)} y2="220" stroke="#1D4ED8" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x={xForTemp(poly.tg)} y="236" textAnchor="middle" className="font-mono text-[9.5px] fill-blue-800 font-semibold">
            Tg {poly.tg}°
          </text>

          <line x1={xForTemp(poly.tm)} y1="28" x2={xForTemp(poly.tm)} y2="220" stroke="#B45309" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x={xForTemp(poly.tm)} y="236" textAnchor="middle" className="font-mono text-[9.5px] fill-amber-800 font-semibold">
            Tm {poly.tm}°
          </text>

          {/* Axis labels */}
          <text x="16" y="125" transform="rotate(-90 16 125)" textAnchor="middle" className="font-mono text-[10px] fill-slate-600">
            Stiffness / Modulus (MPa)
          </text>
          <text x="378" y="246" textAnchor="end" className="font-mono text-[9px] fill-slate-500">Temperature (°C)</text>

          {/* Curve */}
          <path d={curvePts} fill="none" stroke="#0F172A" strokeWidth="2.6" strokeLinejoin="round" />

          {/* Current temp marker */}
          <line x1={markerX} y1={markerY} x2={markerX} y2="220" stroke={state.color} strokeWidth="1.5" />
          <circle cx={markerX} cy={markerY} r="6.5" fill={state.color} stroke="#FFFFFF" strokeWidth="2" />
        </svg>

        {/* Animated chain mobility strip */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-600">
            <div className="font-semibold text-slate-900 mb-0.5">Chain Segment Mobility</div>
            <span>Amplitude scales from glassy (locked) to viscous flow.</span>
          </div>
          <svg viewBox="0 0 180 44" className="w-44 h-11 shrink-0" aria-hidden="true">
            {[0, 1, 2].map((row) => (
              <path
                key={row}
                d={`M 8 ${12 + row * 10} Q 35 ${6 + row * 10} 62 ${12 + row * 10} T 118 ${12 + row * 10} T 172 ${12 + row * 10}`}
                fill="none"
                stroke={state.color}
                strokeWidth="2.4"
                strokeLinecap="round"
                style={{
                  ['--wiggle-amp' as string]: `${state.wiggle}px`,
                  animation: `chain-wiggle ${Math.max(0.5, 2.2 - state.wiggle * 0.18)}s ease-in-out infinite`,
                  animationDelay: `${row * 0.2}s`,
                }}
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="poly-temp" className="font-medium text-slate-700">
                Sample Temperature
              </label>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">{tempC} °C</span>
            </div>
            <input
              id="poly-temp"
              type="range"
              min={-150}
              max={380}
              step={1}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="lab-slider w-full"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500">
              <span>−150 °C</span>
              <span>25 °C (RT)</span>
              <span>380 °C</span>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setTempC(25)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
              >
                Room Temp (25 °C)
              </button>
              <button
                type="button"
                onClick={() => setTempC(poly.tg)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
              >
                Jump to Tg ({poly.tg} °C)
              </button>
              <button
                type="button"
                onClick={() => setTempC(poly.tm)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
              >
                Jump to Tm ({poly.tm} °C)
              </button>
            </div>
          </div>

          <div className={`border rounded-xl p-4 ${state.bg}`}>
            <div className="text-xs font-mono uppercase tracking-wide opacity-80">Current Phase</div>
            <div className="text-lg font-semibold mt-0.5">{state.label}</div>
            <p className="text-sm mt-1 leading-relaxed">{state.desc}</p>
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-2">
            <div className="text-sm font-semibold text-slate-900">{poly.name} ({poly.abbr})</div>
            <p className="text-sm text-slate-600 leading-relaxed">{poly.note}</p>
            <div className="grid grid-cols-2 gap-4 pt-2 font-mono text-sm">
              <div>
                <div className="text-xs text-slate-500">Tg</div>
                <div className="font-semibold text-slate-900 tabular-nums">{poly.tg} °C</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Tm</div>
                <div className="font-semibold text-slate-900 tabular-nums">{poly.tm} °C</div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-xs text-slate-500 border-t border-slate-100 pt-4">
          Tg measures polymer flexibility and predicts how the material responds to mechanical stress.
        </div>
      </div>
    </div>
  );
}
