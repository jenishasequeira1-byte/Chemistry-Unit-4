import { Download, FileText } from 'lucide-react';
import { PDF_SOURCES } from '../data/lessons';
import type { ModuleId } from '../types/curriculum';

interface NotesViewProps {
  activePdfId: ModuleId;
  onSelectPdf: (moduleId: ModuleId) => void;
}

export function NotesView({ activePdfId, onSelectPdf }: NotesViewProps) {
  const active = PDF_SOURCES.find((p) => p.id === activePdfId) ?? PDF_SOURCES[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Original Handwritten Notes</h1>
          <p className="text-sm text-slate-600 mt-1">
            Inspect or download all three source PDFs attached for Unit 4 directly alongside your study tools.
          </p>
        </div>
        <a
          href={active.path}
          download
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white border border-slate-300 text-slate-800 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          Download PDF
        </a>
      </div>

      {/* Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {PDF_SOURCES.map((source) => {
          const isActive = source.id === active.id;
          return (
            <button
              key={source.id}
              type="button"
              onClick={() => onSelectPdf(source.id)}
              className={`text-left flex items-start gap-3 p-4 rounded-xl border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <FileText className={`w-5 h-5 shrink-0 mt-0.5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
              <div>
                <div className="text-sm font-semibold">{source.title}</div>
                <div className={`text-xs mt-0.5 ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                  {source.pagesLabel}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Embedded PDF frame */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
          <span>
            {active.title} · {active.pagesLabel}
          </span>
          <a
            href={active.path}
            download
            className="text-slate-700 hover:text-slate-900 underline"
          >
            Save copy
          </a>
        </div>
        <object
          key={active.path}
          data={active.path}
          type="application/pdf"
          className="w-full h-[76vh] bg-slate-100"
          aria-label={active.title}
        >
          <div className="p-10 text-center space-y-3">
            <p className="text-sm text-slate-700">
              Your browser could not display this PDF inline.
            </p>
            <a
              href={active.path}
              download
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-slate-900 text-white rounded-lg"
            >
              <Download className="w-4 h-4" />
              Download {active.title}
            </a>
          </div>
        </object>
      </div>
    </div>
  );
}
