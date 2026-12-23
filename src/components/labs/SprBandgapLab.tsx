import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

function getGoldSpr(sizeNm: number) {
  if (sizeNm <= 6) {
    return {
      regime: '2–5 nm (Quantum regime)',
      wavelength: 517,
      color: '#DC2626',
      liquidTint: 'rgba(220, 38, 38, 0.22)',
      bandGapLabel: 'Wide discrete gap (HOMO–LUMO like)',
      bandGapPx: 68,
      levels: 3,
      shiftNote: 'Strongest blue shift toward shorter wavelength (517 nm).',
    };
  }
  if (sizeNm <= 25) {
    const t = (sizeNm - 6) / 19;
    const wavelength = Math.round(517 + t * 7);
    return {
      regime: '10–20 nm (Colloidal ruby)',
      wavelength: Math.max(520, Math.min(524, wavelength)),
      color: '#BE123C',
      liquidTint: 'rgba(190, 18, 60, 0.22)',
      bandGapLabel: 'Discrete bands, elevated gap',
      bandGapPx: Math.round(52 - t * 12),
      levels: 5,
      shiftNote: 'Intermediate gold colloid absorbing green light around 524 nm.',
    };
  }
  if (sizeNm <= 70) {
    const t = (sizeNm - 25) / 45;
    const wavelength = Math.round(524 + t * 51);
    return {
      regime: '>50 nm (Larger colloid)',
      wavelength,
      color: '#7E22CE',
      liquidTint: 'rgba(126, 34, 206, 0.2)',
      bandGapLabel: 'Narrowing gap, quasi-continuous',
      bandGapPx: Math.round(36 - t * 16),
      levels: 7,
      shiftNote: 'Approaching 575 nm absorption as particle size exceeds 50 nm.',
    };
  }
  return {
    regime: 'Bulk Gold (>100 nm behavior)',
    wavelength: 575,
    color: '#D97706',
    liquidTint: 'rgba(217, 119, 6, 0.2)',
    bandGapLabel: 'Continuous overlapping bands',
    bandGapPx: 10,
    levels: 9,
    shiftNote: 'Bulk metallic behavior returns — yellow color, non-catalytic.',
  };
}

export function SprBandgapLab() {
  const [sizeNm, setSizeNm] = useState(14);
  const [cuts, setCuts] = useState(3); // cube divided into cuts x cuts x cuts

  const spr = getGoldSpr(sizeNm);
  const sideM = 1 / cuts;
  const totalSurfaceArea = 6 * cuts; // (cuts^3) * 6 * (1/cuts)^2 = 6 * cuts m²
  const saToVolume = 6 * cuts; // since V = 1 m³

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive Stage */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Nanoscale Confinement &amp; Gold SPR</h3>
            <p className="text-sm text-slate-500 mt-0.5">Part 1 · pp. 3–5 · Optical shift, band gap widening &amp; cube subdivision</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSizeNm(14);
              setCuts(3);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        {/* Visual Pair: Colloidal Vial + Band Gap Diagram */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Colloidal Gold Suspension */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 flex flex-col items-center justify-between min-h-[240px]">
            <div className="w-full flex items-center justify-between text-xs text-slate-500">
              <span>Colloidal Au Suspension</span>
              <span className="font-mono font-medium text-slate-900 tabular-nums">λ = {spr.wavelength} nm</span>
            </div>

            <svg viewBox="0 0 180 145" className="w-full max-w-[200px] h-36 my-2" aria-label="Gold nanoparticle colloidal suspension">
              {/* Light beam arrow */}
              <line x1="8" y1="78" x2="54" y2="78" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="4 3" />
              <polygon points="54,74 62,78 54,82" fill="#F59E0B" />
              {/* Vial outline */}
              <rect x="64" y="24" width="52" height="106" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
              {/* Vial cap */}
              <rect x="61" y="14" width="58" height="12" rx="2" fill="#334155" />
              {/* Liquid */}
              <rect x="66" y="48" width="48" height="80" rx="4" fill={spr.liquidTint} />
              {/* Gold spheres */}
              {[
                { cx: 80, cy: 70 },
                { cx: 99, cy: 63 },
                { cx: 89, cy: 90 },
                { cx: 78, cy: 108 },
                { cx: 101, cy: 105 },
              ].map((pt, idx) => {
                const r = Math.max(3, Math.min(9, 2.5 + sizeNm / 13));
                return (
                  <circle
                    key={idx}
                    cx={pt.cx}
                    cy={pt.cy}
                    r={r}
                    fill={spr.color}
                    opacity={0.9}
                    style={{ transition: 'r 200ms cubic-bezier(0.16,1,0.3,1), fill 200ms' }}
                  />
                );
              })}
              {/* Wavelength readout */}
              <text x="128" y="82" className="font-mono text-[10px] fill-slate-600">{spr.wavelength} nm</text>
            </svg>

            <div className="w-full text-center">
              <div className="text-sm font-semibold text-slate-900">{spr.regime}</div>
              <div className="text-xs text-slate-500 mt-0.5">{spr.shiftNote}</div>
            </div>
          </div>

          {/* Band Gap Diagram */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 flex flex-col items-center justify-between min-h-[240px]">
            <div className="w-full flex items-center justify-between text-xs text-slate-500">
              <span>Energy Band Gap</span>
              <span className="font-mono font-medium text-slate-900 tabular-nums">{sizeNm} nm</span>
            </div>

            <svg viewBox="0 0 180 145" className="w-full max-w-[200px] h-36 my-2" aria-label="Energy band gap diagram">
              {/* Y-axis */}
              <line x1="22" y1="128" x2="22" y2="16" stroke="#64748B" strokeWidth="1.5" />
              <polygon points="18,18 22,10 26,18" fill="#64748B" />
              <text x="8" y="76" transform="rotate(-90 8 76)" className="font-mono text-[10px] fill-slate-500">Energy</text>

              {/* CB (top) */}
              {Array.from({ length: spr.levels }).map((_, i) => {
                const centerY = 72;
                const y = centerY - spr.bandGapPx / 2 - i * (36 / Math.max(spr.levels, 1));
                if (y < 14) return null;
                return (
                  <line
                    key={`cb-${i}`}
                    x1="50"
                    y1={y}
                    x2="132"
                    y2={y}
                    stroke="#0284C7"
                    strokeWidth={spr.levels <= 3 ? 2.8 : 2}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* VB (bottom) */}
              {Array.from({ length: spr.levels }).map((_, i) => {
                const centerY = 72;
                const y = centerY + spr.bandGapPx / 2 + i * (36 / Math.max(spr.levels, 1));
                if (y > 130) return null;
                return (
                  <line
                    key={`vb-${i}`}
                    x1="50"
                    y1={y}
                    x2="132"
                    y2={y}
                    stroke="#047857"
                    strokeWidth={spr.levels <= 3 ? 2.8 : 2}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Gap arrow */}
              <line
                x1="146"
                y1={72 - spr.bandGapPx / 2 + 2}
                x2="146"
                y2={72 + spr.bandGapPx / 2 - 2}
                stroke="#B45309"
                strokeWidth="1.5"
              />
              <text x="152" y="75" className="font-mono text-[10px] fill-amber-700 font-semibold">ΔE</text>

              <text x="50" y="139" className="font-mono text-[9px] fill-slate-500">VB</text>
              <text x="120" y="139" className="font-mono text-[9px] fill-slate-500">CB</text>
            </svg>

            <div className="w-full text-center">
              <div className="text-sm font-semibold text-slate-900">{spr.bandGapLabel}</div>
              <div className="text-xs text-slate-500 mt-0.5">Conductivity decreases as band gap widens.</div>
            </div>
          </div>
        </div>

        {/* Cube Subdivision Visualizer */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-sm font-semibold text-slate-900">1 m Cube Subdivision (Surface Area Explosion)</span>
            <span className="font-mono text-xs text-slate-600 tabular-nums">
              {cuts * cuts * cuts} cubes · side = {sideM.toFixed(2)} m
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <div
                className="grid gap-[2px] p-2 bg-white border border-slate-200 rounded-lg"
                style={{
                  gridTemplateColumns: `repeat(${cuts}, minmax(0, 1fr))`,
                  width: 132,
                  height: 132,
                }}
              >
                {Array.from({ length: cuts * cuts }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-[2px] bg-emerald-600/85 border border-emerald-800/30"
                  />
                ))}
              </div>
            </div>
            <div className="sm:col-span-7 grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-slate-500">Total Volume (fixed)</div>
                <div className="text-2xl font-mono font-semibold text-slate-900 tabular-nums">1.0 m³</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Total Surface Area</div>
                <div className="text-2xl font-mono font-semibold text-emerald-700 tabular-nums">{totalSurfaceArea} m²</div>
              </div>
              <div className="col-span-2 pt-2 border-t border-slate-200">
                <div className="text-xs text-slate-500">Surface Area / Volume Ratio</div>
                <div className="text-sm font-mono font-medium text-slate-900 tabular-nums">
                  {saToVolume} m⁻¹  ({cuts}× higher than uncut 1 m cube of 6 m²)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Control & Concept Deck */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div>
            <h4 className="text-base font-semibold text-slate-900 mb-4">Lab Controls</h4>

            {/* Slider 1: Particle diameter */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="gold-size" className="font-medium text-slate-700">
                  Gold Particle Diameter
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">{sizeNm} nm</span>
              </div>
              <input
                id="gold-size"
                type="range"
                min={2}
                max={100}
                step={1}
                value={sizeNm}
                onChange={(e) => setSizeNm(Number(e.target.value))}
                className="lab-slider w-full"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500">
                <span>2 nm</span>
                <span>15 nm</span>
                <span>50 nm</span>
                <span>100 nm</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  { label: '2–5 nm', value: 4 },
                  { label: '10–20 nm', value: 15 },
                  { label: '>50 nm', value: 60 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setSizeNm(preset.value)}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Slider 2: Cube subdivisions */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="cube-cuts" className="font-medium text-slate-700">
                  Cube Divisions per Edge
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">{cuts} × {cuts} × {cuts}</span>
              </div>
              <input
                id="cube-cuts"
                type="range"
                min={1}
                max={8}
                step={1}
                value={cuts}
                onChange={(e) => setCuts(Number(e.target.value))}
                className="lab-slider w-full"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500">
                <span>1 (Bulk)</span>
                <span>4</span>
                <span>8 (512 cubes)</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-5 space-y-3">
            <h4 className="text-sm font-semibold text-slate-900">Key Observations to Remember</h4>
            <ul className="text-sm text-slate-600 space-y-2 leading-relaxed">
              <li><span className="font-medium text-slate-900">Blue Shift:</span> Shrinking diameter from &gt;50 nm (575 nm) to 2–5 nm (517 nm) increases the energy gap and shifts absorbed light to shorter wavelengths.</li>
              <li><span className="font-medium text-slate-900">SPR Drivers:</span> Plasmon frequency depends on particle <span className="font-medium text-slate-900">size</span>, <span className="font-medium text-slate-900">shape</span>, and <span className="font-medium text-slate-900">nature of the metal</span>.</li>
              <li><span className="font-medium text-slate-900">Surface Ratio:</span> Cutting a 1 m cube into n cubes per side multiplies exposed surface area by n while keeping volume at 1 m³.</li>
            </ul>
          </div>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3.5 text-xs text-emerald-900 font-mono">
          Active λ = {spr.wavelength} nm · SA/V = {saToVolume} m⁻¹ · Reactivity ∝ Surface Energy
        </div>
      </div>
    </div>
  );
}
