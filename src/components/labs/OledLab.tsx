import { useState } from 'react';
import { Power } from 'lucide-react';

interface EmitterOption {
  id: string;
  name: string;
  color: string;
  glow: string;
  molecule: string;
}

const EMITTERS: EmitterOption[] = [
  { id: 'blue', name: 'Blue Emitter', color: '#2563EB', glow: 'rgba(37,99,235,0.45)', molecule: 'Polyfluorene' },
  { id: 'green', name: 'Green Emitter', color: '#059669', glow: 'rgba(5,150,105,0.45)', molecule: 'PPV derivative' },
  { id: 'amber', name: 'Amber / Red Emitter', color: '#DC2626', glow: 'rgba(220,38,38,0.42)', molecule: 'Phosphorescent complex' },
];

const OLED_TYPES = [
  { name: 'Passive Matrix (PMOLED)', detail: 'Perpendicular anode/cathode strips; external circuitry; higher power; small screens.' },
  { name: 'Active Matrix (AMOLED)', detail: 'Continuous layers + TFT array backplate; lower power than PMOLED; large displays.' },
  { name: 'White OLED', detail: 'Uniform, energy-efficient incandescent-quality light for large lighting systems.' },
  { name: 'Foldable OLED', detail: 'Metallic foil or plastic substrate; ultra-thin, reduces breakage; phones & PDAs.' },
  { name: 'Transparent OLED', detail: 'Transparent substrate, anode & cathode; bidirectional light; projectors & glasses.' },
  { name: 'Top-Emitting OLED', detail: 'Opaque/reflective substrate; suited for active matrix; small card displays.' },
];

export function OledLab() {
  const [powered, setPowered] = useState(true);
  const [currentDensity, setCurrentDensity] = useState(70); // 10..100
  const [emitterId, setEmitterId] = useState('blue');

  const emitter = EMITTERS.find((e) => e.id === emitterId) ?? EMITTERS[0];
  const animDuration = Math.max(0.7, 2.4 - currentDensity * 0.015);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive OLED Cross-Section */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">OLED 5-Layer Electroluminescent Simulator</h3>
              <p className="text-sm text-slate-500 mt-0.5">Part 2 · pp. 21–22 · Electron–hole recombination &amp; light emission</p>
            </div>
            <button
              type="button"
              onClick={() => setPowered((p) => !p)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                powered ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Power className="w-3.5 h-3.5" />
              {powered ? 'Voltage On' : 'Voltage Off'}
            </button>
          </div>

          <div className="relative bg-slate-950 rounded-xl p-5 overflow-hidden border border-slate-800">
            {/* Emitted light glow inside chamber when powered */}
            {powered && (
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(ellipse at center bottom, ${emitter.glow}, transparent 72%)`,
                  opacity: currentDensity / 100,
                }}
              />
            )}

            <svg viewBox="0 0 420 220" className="w-full h-auto relative z-10" aria-label="OLED 5-layer cross section">
              {/* Layer labels */}
              <g className="font-mono text-[9.5px] fill-slate-300">
                <text x="12" y="34">Cathode (Mg)</text>
                <text x="12" y="74">Emissive Layer</text>
                <text x="12" y="114">Conductive Layer</text>
                <text x="12" y="154">Anode (ITO)</text>
                <text x="12" y="190">Glass Substrate</text>
              </g>

              {/* Horizontal stack (right side) */}
              <rect x="130" y="18" width="248" height="28" rx="4" fill="#64748B" />
              <text x="254" y="36" textAnchor="middle" className="font-mono text-[10px] fill-white font-semibold">
                Injects electrons (e⁻)
              </text>

              <rect
                x="130"
                y="54"
                width="248"
                height="34"
                rx="4"
                fill={powered ? emitter.color : '#334155'}
                fillOpacity={powered ? 0.35 + (currentDensity / 100) * 0.55 : 0.7}
                stroke={powered ? emitter.color : '#475569'}
                strokeWidth="1.5"
              />
              <text x="254" y="75" textAnchor="middle" className="font-mono text-[10px] fill-white">
                {emitter.molecule} · Recombination Zone
              </text>

              <rect x="130" y="96" width="248" height="32" rx="4" fill="#0F766E" fillOpacity="0.55" stroke="#14B8A6" strokeWidth="1" />
              <text x="254" y="116" textAnchor="middle" className="font-mono text-[10px] fill-teal-100">
                Polyaniline · Transports holes (+)
              </text>

              <rect x="130" y="136" width="248" height="28" rx="4" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1" />
              <text x="254" y="154" textAnchor="middle" className="font-mono text-[10px] fill-sky-100">
                Transparent Anode (ITO)
              </text>

              <rect x="130" y="172" width="248" height="26" rx="4" fill="#E2E8F0" fillOpacity="0.18" stroke="#94A3B8" strokeWidth="1" />
              <text x="254" y="189" textAnchor="middle" className="font-mono text-[10px] fill-slate-200">
                Transparent Glass Support
              </text>

              {/* Animated electrons descending & holes ascending */}
              {powered &&
                [175, 225, 275, 325].map((x, idx) => (
                  <g key={x}>
                    {/* Electron from cathode to emissive */}
                    <circle
                      cx={x}
                      cy="46"
                      r="4"
                      fill="#FDE047"
                      style={{
                        animation: `photon-pulse ${animDuration}s ease-in-out infinite`,
                        animationDelay: `${idx * 0.25}s`,
                      }}
                    />
                    <text x={x} y="49" textAnchor="middle" className="font-mono text-[6px] fill-slate-900 font-bold">−</text>

                    {/* Photon emitted downward out of ITO & glass */}
                    <line
                      x1={x}
                      y1="88"
                      x2={x}
                      y2="214"
                      stroke={emitter.color}
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      opacity={0.35 + (currentDensity / 100) * 0.65}
                    />
                    <polygon points={`${x - 4},210 ${x},218 ${x + 4},210`} fill={emitter.color} />

                    {/* Hole rising from anode to conductive/emissive */}
                    <circle
                      cx={x + 12}
                      cy="128"
                      r="4"
                      fill="#FFFFFF"
                      stroke="#14B8A6"
                      strokeWidth="1.5"
                      style={{
                        animation: `photon-pulse ${animDuration}s ease-in-out infinite`,
                        animationDelay: `${idx * 0.3 + 0.1}s`,
                      }}
                    />
                    <text x={x + 12} y="130.5" textAnchor="middle" className="font-mono text-[6.5px] fill-slate-900 font-bold">+</text>
                  </g>
                ))}
            </svg>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="text-sm font-semibold text-slate-900">Organic Emitter Molecule (Controls Color)</div>
              <div className="flex flex-col gap-2">
                {EMITTERS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEmitterId(opt.id)}
                    className={`flex items-center justify-between px-3.5 py-2.5 text-sm rounded-lg border transition-colors cursor-pointer ${
                      emitterId === opt.id
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <span className="font-medium">{opt.name}</span>
                    <span className={`font-mono text-xs ${emitterId === opt.id ? 'text-slate-300' : 'text-slate-500'}`}>
                      {opt.molecule}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-5">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="oled-current" className="font-medium text-slate-700">
                  Current Density (Controls Intensity)
                </label>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {powered ? `${currentDensity} mA/cm²` : '0 mA/cm²'}
                </span>
              </div>
              <input
                id="oled-current"
                type="range"
                min={10}
                max={100}
                step={5}
                value={currentDensity}
                disabled={!powered}
                onChange={(e) => setCurrentDensity(Number(e.target.value))}
                className="lab-slider w-full disabled:opacity-40"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500">
                <span>10 mA/cm² (Dim)</span>
                <span>100 mA/cm² (Bright)</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700 leading-relaxed">
            <span className="font-semibold text-slate-900">Key rule:</span> Recombination happens closer to the emissive layer. Unlike LEDs/LCDs, OLEDs need no backlight and reach up to a 170° viewing angle.
          </div>
        </div>
      </div>

      {/* 6 OLED Types Grid */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h4 className="text-base font-semibold text-slate-900 mb-4">All 6 OLED Architectures (Part 2 · p. 22)</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {OLED_TYPES.map((t) => (
            <div key={t.name} className="bg-slate-50 border border-slate-200/80 rounded-lg p-4">
              <div className="text-sm font-semibold text-slate-900">{t.name}</div>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{t.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
