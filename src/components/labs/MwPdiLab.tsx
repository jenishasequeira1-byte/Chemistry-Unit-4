import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface Fraction {
  id: string;
  count: number; // n_i
  mw: number; // M_i
}

const PRESETS: { name: string; fractions: Fraction[]; a: number }[] = [
  {
    name: 'Exam Problem (2:2 mix)',
    a: 0.7,
    fractions: [
      { id: 'p1', count: 2, mw: 10000 },
      { id: 'p2', count: 2, mw: 30000 },
    ],
  },
  {
    name: 'Polydisperse Blend',
    a: 0.72,
    fractions: [
      { id: 'b1', count: 10, mw: 10000 },
      { id: 'b2', count: 25, mw: 30000 },
      { id: 'b3', count: 15, mw: 60000 },
      { id: 'b4', count: 5, mw: 100000 },
    ],
  },
  {
    name: 'Monodisperse (PDI = 1)',
    a: 0.7,
    fractions: [{ id: 'm1', count: 100, mw: 50000 }],
  },
];

export function MwPdiLab() {
  const [fractions, setFractions] = useState<Fraction[]>(PRESETS[1].fractions);
  const [alpha, setAlpha] = useState(0.72);

  const valid = fractions.filter((f) => f.count > 0 && f.mw > 0);
  const sumN = valid.reduce((acc, f) => acc + f.count, 0);
  const sumNM = valid.reduce((acc, f) => acc + f.count * f.mw, 0);
  const sumNM2 = valid.reduce((acc, f) => acc + f.count * f.mw * f.mw, 0);
  const sumNMa = valid.reduce((acc, f) => acc + f.count * Math.pow(f.mw, 1 + alpha), 0);

  const mn = sumN > 0 ? sumNM / sumN : 0;
  const mw = sumNM > 0 ? sumNM2 / sumNM : 0;
  const mv = sumNM > 0 ? Math.pow(sumNMa / sumNM, 1 / alpha) : 0;
  const pdi = mn > 0 ? mw / mn : 0;

  const isMono = Math.abs(pdi - 1) < 0.001;

  // Plot geometry
  const maxM = Math.max(...valid.map((f) => f.mw), 10000) * 1.15;
  const maxWeight = Math.max(...valid.map((f) => f.count * f.mw), 1);
  const xForM = (m: number) => 48 + (m / maxM) * 320;

  const updateFraction = (id: string, field: 'count' | 'mw', value: number) => {
    setFractions((prev) =>
      prev.map((f) => (f.id === id ? { ...f, [field]: Number.isFinite(value) && value >= 0 ? value : 0 } : f))
    );
  };

  const addFraction = () => {
    setFractions((prev) => [...prev, { id: `f-${Date.now()}`, count: 10, mw: 40000 }]);
  };

  const removeFraction = (id: string) => {
    if (fractions.length <= 1) return;
    setFractions((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Results + Distribution Plot */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-6">
        <div className="border-b border-slate-100 pb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Average Molecular Weight &amp; PDI Calculator</h3>
            <p className="text-sm text-slate-500 mt-0.5">Part 2 · p. 20 · Exact M̄n, M̄v, M̄w and Polydispersity Index</p>
          </div>
        </div>

        {/* Computed Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5">
            <div className="text-xs text-slate-500">M̄n (Number)</div>
            <div className="text-lg font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
              {Math.round(mn).toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">Colligative</div>
          </div>
          <div className="bg-blue-50/70 border border-blue-200/80 rounded-lg p-3.5">
            <div className="text-xs text-blue-700">M̄v (Viscosity)</div>
            <div className="text-lg font-mono font-semibold text-blue-900 tabular-nums mt-0.5">
              {Math.round(mv).toLocaleString()}
            </div>
            <div className="text-[11px] text-blue-700 mt-0.5">a = {alpha.toFixed(2)}</div>
          </div>
          <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-lg p-3.5">
            <div className="text-xs text-emerald-800">M̄w (Weight)</div>
            <div className="text-lg font-mono font-semibold text-emerald-900 tabular-nums mt-0.5">
              {Math.round(mw).toLocaleString()}
            </div>
            <div className="text-[11px] text-emerald-800 mt-0.5">Light scattering</div>
          </div>
          <div className="bg-slate-900 text-white rounded-lg p-3.5">
            <div className="text-xs text-slate-300">PDI (M̄w / M̄n)</div>
            <div className="text-lg font-mono font-semibold tabular-nums mt-0.5">{pdi.toFixed(3)}</div>
            <div className="text-[11px] text-slate-300 mt-0.5">{isMono ? 'Monodisperse' : 'Polydisperse'}</div>
          </div>
        </div>

        {/* Distribution Bar + Average Markers */}
        <svg viewBox="0 0 400 220" className="w-full h-auto bg-slate-50 border border-slate-200/80 rounded-xl" aria-label="Polymer molecular weight distribution chart">
          <line x1="48" y1="184" x2="375" y2="184" stroke="#334155" strokeWidth="1.5" />
          <line x1="48" y1="184" x2="48" y2="24" stroke="#334155" strokeWidth="1.5" />
          <text x="16" y="106" transform="rotate(-90 16 106)" textAnchor="middle" className="font-mono text-[10px] fill-slate-600">
            Weight Fraction
          </text>
          <text x="372" y="206" textAnchor="end" className="font-mono text-[10px] fill-slate-600">
            Molecular Weight (Mᵢ)
          </text>

          {/* Weight fraction bars */}
          {valid.map((f) => {
            const h = ((f.count * f.mw) / maxWeight) * 130;
            const x = xForM(f.mw);
            return (
              <g key={f.id}>
                <rect
                  x={x - 11}
                  y={184 - h}
                  width="22"
                  height={Math.max(4, h)}
                  rx="3"
                  fill="#CBD5E1"
                  stroke="#94A3B8"
                  strokeWidth="1"
                />
                <text x={x} y={196} textAnchor="middle" className="font-mono text-[8.5px] fill-slate-500">
                  {Math.round(f.mw / 1000)}k
                </text>
              </g>
            );
          })}

          {/* Markers for Mn, Mv, Mw */}
          {mn > 0 && (
            <>
              <line x1={xForM(mn)} y1="36" x2={xForM(mn)} y2="184" stroke="#0F172A" strokeWidth="2" strokeDasharray="4 2" />
              <text x={xForM(mn)} y="30" textAnchor="middle" className="font-mono text-[9.5px] font-semibold fill-slate-900">M̄n</text>
            </>
          )}
          {mv > 0 && (
            <>
              <line x1={xForM(mv)} y1="52" x2={xForM(mv)} y2="184" stroke="#1D4ED8" strokeWidth="2" />
              <text x={xForM(mv)} y="46" textAnchor="middle" className="font-mono text-[9.5px] font-semibold fill-blue-800">M̄v</text>
            </>
          )}
          {mw > 0 && (
            <>
              <line x1={xForM(mw)} y1="68" x2={xForM(mw)} y2="184" stroke="#047857" strokeWidth="2" />
              <text x={xForM(mw)} y="62" textAnchor="middle" className="font-mono text-[9.5px] font-semibold fill-emerald-800">M̄w</text>
            </>
          )}
        </svg>

        <div className="text-xs font-mono text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3">
          {isMono
            ? 'Verification: All chains are identical → M̄n = M̄v = M̄w and PDI = 1.000 (Monodisperse).'
            : `Verification: ${Math.round(mn).toLocaleString()} (M̄n) < ${Math.round(mv).toLocaleString()} (M̄v) < ${Math.round(mw).toLocaleString()} (M̄w) · Polydisperse sample`}
        </div>
      </div>

      {/* Right: Fraction Inputs */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5">
        <div className="space-y-5">
          <div>
            <h4 className="text-base font-semibold text-slate-900 mb-2">Load Preset</h4>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    setFractions(preset.fractions.map((f) => ({ ...f })));
                    setAlpha(preset.a);
                  }}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="mh-alpha" className="font-medium text-slate-700">
                Mark–Houwink Parameter (a)
              </label>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">{alpha.toFixed(2)}</span>
            </div>
            <input
              id="mh-alpha"
              type="range"
              min={0.5}
              max={0.9}
              step={0.01}
              value={alpha}
              onChange={(e) => setAlpha(Number(e.target.value))}
              className="lab-slider w-full"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500">
              <span>0.50 (min)</span>
              <span>0.70</span>
              <span>0.90 (max)</span>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">Polymer Fractions (nᵢ, Mᵢ)</span>
              <button
                type="button"
                onClick={addFraction}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Row
              </button>
            </div>

            <div className="grid grid-cols-12 gap-2 text-[11px] font-medium text-slate-500 px-1">
              <div className="col-span-4">Moles / Count (nᵢ)</div>
              <div className="col-span-6">Molecular Wt (Mᵢ, g/mol)</div>
              <div className="col-span-2" />
            </div>

            <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
              {fractions.map((f) => (
                <div key={f.id} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="number"
                    min={0}
                    value={f.count}
                    onChange={(e) => updateFraction(f.id, 'count', Number(e.target.value))}
                    className="col-span-4 px-2.5 py-2 text-sm font-mono tabular-nums border border-slate-200 rounded-lg focus:border-slate-900 focus:outline-none"
                    aria-label="Number of polymer units"
                  />
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={f.mw}
                    onChange={(e) => updateFraction(f.id, 'mw', Number(e.target.value))}
                    className="col-span-6 px-2.5 py-2 text-sm font-mono tabular-nums border border-slate-200 rounded-lg focus:border-slate-900 focus:outline-none"
                    aria-label="Molecular weight"
                  />
                  <button
                    type="button"
                    onClick={() => removeFraction(f.id)}
                    disabled={fractions.length <= 1}
                    className="col-span-2 flex items-center justify-center py-2 text-slate-400 hover:text-red-600 disabled:opacity-30 cursor-pointer"
                    aria-label="Remove fraction row"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-xs text-slate-500 border-t border-slate-100 pt-3">
          M̄v lies closer to M̄w because larger polymer chains contribute disproportionately more to solution viscosity.
        </div>
      </div>
    </div>
  );
}
