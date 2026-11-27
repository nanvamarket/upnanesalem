import React, { useState } from 'react';
import { Play, Bookmark, GitCompareArrows, Wrench } from 'lucide-react';
import { BakeryMachine } from '../types/machine';

interface MachineCardProps {
  machine: BakeryMachine;
  isSaved: boolean;
  isCompared: boolean;
  onOpenDetail: (machine: BakeryMachine, initialTab?: 'video' | 'gallery') => void;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
}

export const MachineCard: React.FC<MachineCardProps> = ({
  machine,
  isSaved,
  isCompared,
  onOpenDetail,
  onToggleSave,
  onToggleCompare,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* 4:3 Studio Image Surface */}
      <div
        onClick={() => onOpenDetail(machine, 'gallery')}
        className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden cursor-pointer"
      >
        {!imgError ? (
          <img
            src={machine.primaryImage}
            alt={machine.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500 p-6 text-center">
            <Wrench className="w-10 h-10 mb-2 text-slate-400" aria-hidden="true" />
            <span className="text-sm font-semibold text-slate-700">{machine.name}</span>
            <span className="font-mono-tech text-xs text-slate-500 mt-1">{machine.modelCode}</span>
          </div>
        )}

        {/* Measured subtle scrim at bottom for quick video trigger */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent pointer-events-none" />

        <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between gap-2">
          <span className="font-mono-tech text-xs font-medium text-white/95 tabular-nums">
            {machine.modelCode}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(machine, 'video');
            }}
            className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-md bg-slate-950/80 hover:bg-orange-700 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>تماشای ویدیو</span>
          </button>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Zero-pill unboxed metadata */}
        <div className="flex items-center gap-2 text-xs text-slate-500 truncate">
          <span>{machine.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{machine.fuelTypes.join(' / ')}</span>
          <span aria-hidden="true">·</span>
          <span>{machine.scale}</span>
        </div>

        <h3
          onClick={() => onOpenDetail(machine, 'gallery')}
          className="mt-2 text-base font-bold text-slate-900 leading-snug cursor-pointer hover:text-orange-700 transition-colors"
        >
          {machine.name}
        </h3>

        <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
          {machine.shortSummary}
        </p>

        {/* Key Capacity & Bread Fit */}
        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
          <div>
            <span className="text-slate-500 block">ظرفیت پخت / تولید</span>
            <span className="font-semibold text-slate-900 tabular-nums mt-0.5 block">
              {machine.capacitySummary}
            </span>
          </div>
          <div className="text-left">
            <span className="text-slate-500 block">مناسب برای</span>
            <span className="font-medium text-slate-800 mt-0.5 block truncate max-w-[140px]">
              {machine.breadTypes.slice(0, 2).join('، ')}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenDetail(machine, 'gallery')}
            className="flex-1 min-h-[42px] px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            مشاهده مشخصات و تصاویر
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(machine.id)}
            aria-pressed={isCompared}
            title="افزودن به مقایسه"
            aria-label={isCompared ? 'حذف از مقایسه' : 'افزودن به مقایسه'}
            className={`min-h-[42px] min-w-[42px] px-2.5 rounded-lg border text-xs font-medium inline-flex items-center justify-center transition-colors cursor-pointer ${
              isCompared
                ? 'bg-orange-50 border-orange-600 text-orange-800'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <GitCompareArrows className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(machine.id)}
            aria-pressed={isSaved}
            title="ذخیره دستگاه"
            aria-label={isSaved ? 'حذف از ذخیره‌شده‌ها' : 'ذخیره دستگاه'}
            className={`min-h-[42px] min-w-[42px] px-2.5 rounded-lg border inline-flex items-center justify-center transition-colors cursor-pointer ${
              isSaved
                ? 'bg-slate-900 border-slate-900 text-white'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>
    </article>
  );
};
