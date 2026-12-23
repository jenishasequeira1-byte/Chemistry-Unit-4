import type { LabId } from '../../types/curriculum';
import { AtomEconomyLab } from './AtomEconomyLab';
import { MagnetismLab } from './MagnetismLab';
import { MwPdiLab } from './MwPdiLab';
import { OledLab } from './OledLab';
import { SprBandgapLab } from './SprBandgapLab';
import { TgExplorerLab } from './TgExplorerLab';

const LAB_TABS: { id: LabId; label: string; module: string }[] = [
  { id: 'spr-bandgap', label: 'Gold SPR & Band Gap', module: 'Nano' },
  { id: 'magnetism', label: 'Superparamagnetism', module: 'Nano' },
  { id: 'tg-explorer', label: 'Polymer Tg / Tm', module: 'Polymers' },
  { id: 'mw-pdi', label: 'MW & PDI Calculator', module: 'Polymers' },
  { id: 'oled-sim', label: 'OLED 5-Layer Sim', module: 'Polymers' },
  { id: 'atom-economy', label: 'Atom Economy', module: 'Green' },
];

interface LabsViewProps {
  activeLab: LabId;
  onSelectLab: (labId: LabId) => void;
}

export function LabsView({ activeLab, onSelectLab }: LabsViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Interactive Chemistry Labs</h1>
          <p className="text-slate-600 mt-1 text-sm sm:text-base">
            Six hands-on simulations and calculators built directly from your Unit 4 equations, graphs, and tables.
          </p>
        </div>
      </div>

      {/* Horizontal tab bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-200">
        {LAB_TABS.map((tab) => {
          const isActive = tab.id === activeLab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectLab(tab.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab.label}
              <span className={`ml-1.5 text-[11px] font-normal ${isActive ? 'text-slate-300' : 'text-slate-400'}`}>
                {tab.module}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active simulation */}
      <div>
        {activeLab === 'spr-bandgap' && <SprBandgapLab />}
        {activeLab === 'magnetism' && <MagnetismLab />}
        {activeLab === 'tg-explorer' && <TgExplorerLab />}
        {activeLab === 'mw-pdi' && <MwPdiLab />}
        {activeLab === 'oled-sim' && <OledLab />}
        {activeLab === 'atom-economy' && <AtomEconomyLab />}
      </div>
    </div>
  );
}
