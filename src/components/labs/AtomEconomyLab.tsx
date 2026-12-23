import { useState } from 'react';

interface ReactionPreset {
  id: string;
  label: string;
  type: 'Addition' | 'Rearrangement' | 'Substitution' | 'Elimination' | 'Condensation';
  equation: string;
  desiredFw: number;
  totalReactantsFw: number;
  note: string;
}

const PRESETS: ReactionPreset[] = [
  {
    id: 'addition',
    label: 'Ethylene → Polyethylene',
    type: 'Addition',
    equation: 'CH₂=CH₂  →  −(CH₂−CH₂)−',
    desiredFw: 28,
    totalReactantsFw: 28,
    note: 'Every reactant atom enters the product → 100% atom economy (Green Synthesis).',
  },
  {
    id: 'rearrangement',
    label: 'Rearrangement (Ideal)',
    type: 'Rearrangement',
    equation: 'Reactant A  →  Isomer B',
    desiredFw: 136,
    totalReactantsFw: 136,
    note: 'Atoms merely reorganize without losing byproducts → 100% atom economy.',
  },
  {
    id: 'substitution',
    label: 'Substitution Example',
    type: 'Substitution',
    equation: 'R−OH + HBr  →  R−Br + H₂O (e.g. C₄H₉OH)',
    desiredFw: 137,
    totalReactantsFw: 155,
    note: 'Byproduct H₂O (18 g/mol) is lost → moderate atom economy.',
  },
  {
    id: 'condensation',
    label: 'Nylon 6,6 Repeat Unit',
    type: 'Condensation',
    equation: 'H₂N(CH₂)₆NH₂ + HOOC(CH₂)₄COOH → repeat + 2 H₂O',
    desiredFw: 226,
    totalReactantsFw: 262,
    note: 'Two water molecules (36 g/mol) are eliminated per repeat unit.',
  },
  {
    id: 'elimination',
    label: 'Elimination Example',
    type: 'Elimination',
    equation: 'C₂H₅Br + KOH  →  C₂H₄ + KBr + H₂O',
    desiredFw: 28,
    totalReactantsFw: 165,
    note: 'Most reactant mass becomes KBr + H₂O waste → low atom economy.',
  },
];

export function AtomEconomyLab() {
  const [selectedId, setSelectedId] = useState('addition');
  const [desiredFw, setDesiredFw] = useState(28);
  const [totalFw, setTotalFw] = useState(28);

  const preset = PRESETS.find((p) => p.id === selectedId);
  const safeTotal = Math.max(totalFw, 0.01);
  const ae = Math.min(100, Math.max(0, (desiredFw / safeTotal) * 100));
  const wastePercent = Math.max(0, 100 - ae);

  const verdict =
    ae >= 99.5
      ? { label: 'Ideal Green Synthesis (100%)', cls: 'bg-emerald-50 border-emerald-200 text-emerald-900', bar: 'bg-emerald-600' }
      : ae >= 70
      ? { label: 'Moderate to High Atom Economy', cls: 'bg-blue-50 border-blue-200 text-blue-900', bar: 'bg-blue-600' }
      : { label: 'Low Atom Economy — High Waste', cls: 'bg-amber-50 border-amber-200 text-amber-900', bar: 'bg-amber-600' };

  const applyPreset = (p: ReactionPreset) => {
    setSelectedId(p.id);
    setDesiredFw(p.desiredFw);
    setTotalFw(p.totalReactantsFw);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col gap-6">
        <div className="border-b border-slate-100 pb-4">
          <h3 className="text-xl font-semibold text-slate-900">Atom Economy Calculator</h3>
          <p className="text-sm text-slate-500 mt-0.5">Part 3 · p. 2 · Principle 2: maximize reactant incorporation into target product</p>
        </div>

        {/* Formula box */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-center">
          <div className="text-xs text-slate-500 mb-1">Formula</div>
          <div className="font-mono text-sm sm:text-base font-medium text-slate-900">
            % Atom Economy = (FW of desired product / FW of all reactants) × 100
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedId === p.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {p.type}: {p.label}
            </button>
          ))}
        </div>

        {/* Visual Split Bar */}
        <div className="space-y-3">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-xs text-slate-500">Calculated Atom Economy</div>
              <div className="text-4xl font-mono font-semibold text-slate-900 tabular-nums">{ae.toFixed(1)}%</div>
            </div>
            <div className="text-right font-mono text-xs text-slate-500 tabular-nums">
              Waste: {wastePercent.toFixed(1)}% ({Math.max(0, totalFw - desiredFw).toFixed(1)} g/mol)
            </div>
          </div>

          <div className="h-6 w-full rounded-lg overflow-hidden bg-slate-200 flex">
            <div className={`${verdict.bar} transition-all duration-300`} style={{ width: `${ae}%` }} />
          </div>
          <div className="flex justify-between text-xs text-slate-600">
            <span>Incorporated into product</span>
            <span>Byproduct / Waste</span>
          </div>
        </div>

        <div className={`border rounded-xl p-4 text-sm ${verdict.cls}`}>
          <div className="font-semibold">{verdict.label}</div>
          <p className="mt-1 opacity-90">{preset?.equation}</p>
          {preset?.note && <p className="mt-1 text-xs opacity-80">{preset.note}</p>}
        </div>
      </div>

      {/* Right: Custom Inputs */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
        <div className="space-y-5">
          <h4 className="text-base font-semibold text-slate-900">Custom Formula Weight Inputs</h4>

          <div className="space-y-1.5">
            <label htmlFor="ae-desired" className="block text-sm font-medium text-slate-700">
              FW of Atoms Used / Desired Product (g/mol)
            </label>
            <input
              id="ae-desired"
              type="number"
              min={0}
              value={desiredFw}
              onChange={(e) => {
                setSelectedId('custom');
                setDesiredFw(Math.max(0, Number(e.target.value)));
              }}
              className="w-full px-3 py-2.5 text-sm font-mono tabular-nums border border-slate-200 rounded-lg focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="ae-total" className="block text-sm font-medium text-slate-700">
              FW of All Reactants (g/mol)
            </label>
            <input
              id="ae-total"
              type="number"
              min={1}
              value={totalFw}
              onChange={(e) => {
                setSelectedId('custom');
                setTotalFw(Math.max(1, Number(e.target.value)));
              }}
              className="w-full px-3 py-2.5 text-sm font-mono tabular-nums border border-slate-200 rounded-lg focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div className="border-t border-slate-100 pt-4">
            <div className="text-xs font-semibold text-slate-900 mb-2">Syllabus Benchmark Table</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Addition reaction</span>
                <span className="font-mono font-semibold text-emerald-700">100% (Green)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Rearrangement reaction</span>
                <span className="font-mono font-semibold text-emerald-700">100% (Green)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Substitution reaction</span>
                <span className="font-mono text-slate-700">Moderate</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-600">Elimination reaction</span>
                <span className="font-mono text-amber-700">Low</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-xs text-slate-500 border-t border-slate-100 pt-3">
          Avoid temporary protecting/blocking groups (Principle 8) — they lower atom economy even when yield looks high.
        </div>
      </div>
    </div>
  );
}
