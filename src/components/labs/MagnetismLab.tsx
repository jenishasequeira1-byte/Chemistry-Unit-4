import { useState } from 'react';

type MagMode = 'superparamagnetic' | 'ferromagnetic' | 'paramagnetic';

const MODE_INFO: Record<
  MagMode,
  { label: string; color: string; remanence: string; coercivity: string; saturation: string; note: string }
> = {
  superparamagnetic: {
    label: 'Superparamagnetic (Nano Fe, Co, Ni)',
    color: '#047857',
    remanence: 'Zero (0)',
    coercivity: 'Zero (0)',
    saturation: 'High (above paramagnetic)',
    note: 'At the nanoscale, high surface energy eliminates magnetic hysteresis. Nanoparticles magnetize strongly in a field and demagnetize completely when it is removed.',
  },
  ferromagnetic: {
    label: 'Ferromagnetic (Bulk Fe, Co, Ni)',
    color: '#1D4ED8',
    remanence: 'High (retains M)',
    coercivity: 'Non-zero (needs reverse H)',
    saturation: 'High (same ceiling)',
    note: 'Bulk ferromagnets show a wide hysteresis loop: after removing the applied field (H = 0), residual magnetization (remanence) remains.',
  },
  paramagnetic: {
    label: 'Paramagnetic',
    color: '#64748B',
    remanence: 'Zero (0)',
    coercivity: 'Zero (0)',
    saturation: 'Low (gentle slope)',
    note: 'Weakly attracted to magnetic fields with no permanent magnetization and much lower saturation than superparamagnetic nanoparticles.',
  },
};

function sampleM(mode: MagMode, hNorm: number, branch: 'up' | 'down'): number {
  if (mode === 'superparamagnetic') {
    return 0.92 * Math.tanh(hNorm * 2.4);
  }
  if (mode === 'paramagnetic') {
    return 0.42 * Math.tanh(hNorm * 1.15);
  }
  // ferromagnetic hysteresis loop
  const offset = branch === 'down' ? -0.34 : 0.34;
  return 0.92 * Math.tanh((hNorm - offset) * 2.6);
}

function buildPath(mode: MagMode, branch: 'up' | 'down' = 'up') {
  const cx = 200;
  const cy = 140;
  const sx = 155;
  const sy = 105;
  const pts: string[] = [];
  for (let i = -50; i <= 50; i++) {
    const h = i / 50;
    const m = sampleM(mode, h, branch);
    const x = cx + h * sx;
    const y = cy - m * sy;
    pts.push(`${i === -50 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export function MagnetismLab() {
  const [selected, setSelected] = useState<MagMode>('superparamagnetic');
  const [field, setField] = useState(0); // -100 to 100

  const info = MODE_INFO[selected];
  const hNorm = field / 100;
  const mVal = sampleM(selected, hNorm, 'down');
  const dotX = 200 + hNorm * 155;
  const dotY = 140 - mVal * 105;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-5">
        <div className="border-b border-slate-100 pb-4">
          <h3 className="text-xl font-semibold text-slate-900">Superparamagnetism &amp; M–H Hysteresis Loop</h3>
          <p className="text-sm text-slate-500 mt-0.5">Part 1 · p. 6 · Compare nanoscale Fe/Co/Ni with bulk ferromagnetic and paramagnetic behavior</p>
        </div>

        <svg viewBox="0 0 400 280" className="w-full h-auto bg-slate-50 border border-slate-200/80 rounded-xl" aria-label="Magnetization versus magnetic field hysteresis chart">
          {/* Grid lines */}
          {[70, 140, 210].map((y) => (
            <line key={`gy-${y}`} x1="35" y1={y} x2="365" y2={y} stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {[100, 200, 300].map((x) => (
            <line key={`gx-${x}`} x1={x} y1="25" x2={x} y2="255" stroke="#E2E8F0" strokeWidth="1" />
          ))}

          {/* Axes */}
          <line x1="30" y1="140" x2="372" y2="140" stroke="#334155" strokeWidth="1.5" />
          <line x1="200" y1="258" x2="200" y2="18" stroke="#334155" strokeWidth="1.5" />
          <text x="372" y="132" textAnchor="end" className="font-mono text-[10px] fill-slate-700">Magnetic Field (H)</text>
          <text x="208" y="26" className="font-mono text-[10px] fill-slate-700">Magnetization (M)</text>

          {/* Background curves */}
          <path
            d={buildPath('paramagnetic')}
            fill="none"
            stroke="#64748B"
            strokeWidth={selected === 'paramagnetic' ? 3 : 1.5}
            opacity={selected === 'paramagnetic' ? 1 : 0.35}
          />
          <path
            d={buildPath('ferromagnetic', 'up')}
            fill="none"
            stroke="#1D4ED8"
            strokeWidth={selected === 'ferromagnetic' ? 2.6 : 1.2}
            opacity={selected === 'ferromagnetic' ? 1 : 0.3}
          />
          <path
            d={buildPath('ferromagnetic', 'down')}
            fill="none"
            stroke="#1D4ED8"
            strokeWidth={selected === 'ferromagnetic' ? 2.6 : 1.2}
            opacity={selected === 'ferromagnetic' ? 1 : 0.3}
          />
          <path
            d={buildPath('superparamagnetic')}
            fill="none"
            stroke="#047857"
            strokeWidth={selected === 'superparamagnetic' ? 3 : 1.5}
            opacity={selected === 'superparamagnetic' ? 1 : 0.35}
          />

          {/* Annotations for ferromagnetic remanence / coercivity when active */}
          {selected === 'ferromagnetic' && (
            <>
              <line x1="200" y1="140" x2="200" y2="66" stroke="#B91C1C" strokeWidth="2.2" />
              <text x="193" y="98" textAnchor="end" className="font-mono text-[9.5px] fill-red-700 font-medium">Remanence</text>
              <line x1="147" y1="140" x2="200" y2="140" stroke="#B45309" strokeWidth="2.2" />
              <text x="172" y="156" textAnchor="middle" className="font-mono text-[9.5px] fill-amber-700 font-medium">Coercivity</text>
            </>
          )}

          {/* Active field marker */}
          <circle cx={dotX} cy={dotY} r="6" fill={info.color} stroke="#FFFFFF" strokeWidth="2" />
        </svg>

        <div className="flex flex-wrap gap-2">
          {(['superparamagnetic', 'ferromagnetic', 'paramagnetic'] as MagMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setSelected(mode)}
              className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selected === mode
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {mode === 'superparamagnetic' ? 'Superparamagnetic' : mode === 'ferromagnetic' ? 'Ferromagnetic' : 'Paramagnetic'}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
        <div className="space-y-5">
          <div>
            <div className="text-xs text-slate-500">Selected Regime</div>
            <h4 className="text-lg font-semibold text-slate-900 mt-0.5">{info.label}</h4>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{info.note}</p>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-5">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="mag-field" className="font-medium text-slate-700">
                Applied Magnetic Field (H)
              </label>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {field > 0 ? `+${field}` : field}%
              </span>
            </div>
            <input
              id="mag-field"
              type="range"
              min={-100}
              max={100}
              step={5}
              value={field}
              onChange={(e) => setField(Number(e.target.value))}
              className="lab-slider w-full"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500">
              <span>Reverse (−100%)</span>
              <span>Zero (H = 0)</span>
              <span>Forward (+100%)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-5">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Saturation Magnetization</span>
              <span className="font-medium text-slate-900">{info.saturation}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Remanence (at H = 0)</span>
              <span className="font-medium text-slate-900">{info.remanence}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Coercivity</span>
              <span className="font-medium text-slate-900">{info.coercivity}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Current M (normalized)</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">{mVal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700">
          Bonus contrast from notes: <span className="font-medium text-slate-900">Bulk Au &amp; Pt</span> are non-magnetic, while <span className="font-medium text-slate-900">Nano Au &amp; Pt</span> become magnetic.
        </div>
      </div>
    </div>
  );
}
