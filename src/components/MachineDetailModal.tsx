import React, { useEffect, useState } from 'react';
import {
  X,
  Film,
  Image as ImageIcon,
  Ruler,
  Bookmark,
  GitCompareArrows,
  PhoneCall,
  Check,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BakeryMachine } from '../types/machine';
import { MachineVideoTheater } from './MachineVideoTheater';
import { MachineBlueprintSVG } from './MachineBlueprintSVG';

interface MachineDetailModalProps {
  machine: BakeryMachine | null;
  initialTab?: 'video' | 'gallery' | 'blueprint';
  isSaved: boolean;
  isCompared: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onRequestQuote: (machine: BakeryMachine) => void;
}

export const MachineDetailModal: React.FC<MachineDetailModalProps> = ({
  machine,
  initialTab = 'video',
  isSaved,
  isCompared,
  onClose,
  onToggleSave,
  onToggleCompare,
  onRequestQuote,
}) => {
  const [activeMediaTab, setActiveMediaTab] = useState<'video' | 'gallery' | 'blueprint'>(initialTab);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    setActiveMediaTab(initialTab);
    setSelectedPhotoIdx(0);
    setIsZoomed(false);
  }, [machine?.id, initialTab]);

  useEffect(() => {
    if (!machine) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [machine, onClose]);

  if (!machine) return null;

  const activePhoto = machine.gallery[selectedPhotoIdx] ?? machine.gallery[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-xs sm:p-4 lg:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="machine-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl bg-white sm:rounded-2xl rounded-t-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-white shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-mono-tech font-semibold text-orange-700">{machine.modelCode}</span>
              <span aria-hidden="true">·</span>
              <span>{machine.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{machine.scale}</span>
            </div>
            <h2
              id="machine-detail-title"
              className="text-lg sm:text-xl font-bold text-slate-900 truncate mt-0.5"
            >
              {machine.name}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompare(machine.id)}
              className={`hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                isCompared
                  ? 'bg-orange-50 border-orange-600 text-orange-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <GitCompareArrows className="w-4 h-4" />
              <span>{isCompared ? 'در لیست مقایسه' : 'مقایسه'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(machine.id)}
              className={`hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'ذخیره شد' : 'ذخیره'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="بستن پنجره"
              className="min-h-[42px] min-w-[42px] rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Two-Column Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Media Column (Video, Gallery, Blueprint) */}
            <div className="lg:col-span-7 space-y-4">
              {/* Segmented Media Switcher */}
              <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setActiveMediaTab('video')}
                  className={`flex-1 sm:flex-initial min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                    activeMediaTab === 'video'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Film className="w-4 h-4 text-orange-700" aria-hidden="true" />
                  <span>فیلم عملکرد</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMediaTab('gallery')}
                  className={`flex-1 sm:flex-initial min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                    activeMediaTab === 'gallery'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ImageIcon className="w-4 h-4 text-orange-700" aria-hidden="true" />
                  <span>گالری تصاویر</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMediaTab('blueprint')}
                  className={`flex-1 sm:flex-initial min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                    activeMediaTab === 'blueprint'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Ruler className="w-4 h-4 text-orange-700" aria-hidden="true" />
                  <span>نقشه ابعادی</span>
                </button>
              </div>

              {activeMediaTab === 'video' && <MachineVideoTheater machine={machine} />}

              {activeMediaTab === 'gallery' && (
                <div className="space-y-3">
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                    <img
                      src={activePhoto.url}
                      alt={activePhoto.caption}
                      referrerPolicy="no-referrer"
                      style={{
                        objectPosition: activePhoto.objectPosition,
                        transform: `scale(${
                          isZoomed
                            ? (activePhoto.scale ?? 1) * 1.35
                            : activePhoto.scale ?? 1
                        })`,
                      }}
                      className="w-full h-full object-cover transition-transform duration-300"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent text-white">
                      <p className="text-sm font-bold">{activePhoto.caption}</p>
                      <p className="text-xs text-slate-200 mt-1">{activePhoto.detailNote}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsZoomed((z) => !z)}
                      aria-label={isZoomed ? 'بازگشت به نمای عادی' : 'بزرگنمایی تصویر'}
                      className="absolute top-3 left-3 min-h-[40px] px-3 rounded-lg bg-slate-950/75 hover:bg-slate-900 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                      <span>{isZoomed ? 'نمای عادی' : 'بزرگنمایی'}</span>
                    </button>
                  </div>

                  {/* Thumbnails */}
                  <div className="grid grid-cols-3 gap-3">
                    {machine.gallery.map((photo, idx) => {
                      const active = idx === selectedPhotoIdx;
                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => {
                            setSelectedPhotoIdx(idx);
                            setIsZoomed(false);
                          }}
                          className={`text-right rounded-lg overflow-hidden border transition-colors cursor-pointer bg-white ${
                            active
                              ? 'border-orange-700 ring-2 ring-orange-700/20'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                            <img
                              src={photo.url}
                              alt={photo.caption}
                              referrerPolicy="no-referrer"
                              style={{
                                objectPosition: photo.objectPosition,
                                transform: `scale(${photo.scale ?? 1})`,
                              }}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="p-2 text-[11px] font-medium text-slate-700 truncate">
                            {photo.caption}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeMediaTab === 'blueprint' && <MachineBlueprintSVG machine={machine} />}

              {/* Highlights Section */}
              <div className="pt-4 border-t border-slate-200">
                <h3 className="text-sm font-bold text-slate-900">مزایای کلیدی مهندسی</h3>
                <ul className="mt-3 space-y-2.5">
                  {machine.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-orange-700 shrink-0 mt-1" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Specs & Inquiry Column */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-sm text-slate-700 leading-relaxed">{machine.fullDescription}</p>
              </div>

              {/* Quick Summary Strip */}
              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <span className="text-xs text-slate-500 block">ظرفیت تولید</span>
                  <span className="text-sm font-bold text-slate-900 tabular-nums mt-0.5 block">
                    {machine.capacitySummary}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">سوخت و توان</span>
                  <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                    {machine.fuelTypes.join(' / ')}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">گارانتی رسمی کارخانه</span>
                  <span className="text-sm font-bold text-slate-900 tabular-nums mt-0.5 block">
                    {machine.warrantyMonths.toLocaleString('fa-IR')} ماه بی‌قید و شرط
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">زمان تحویل</span>
                  <span className="text-sm font-bold text-slate-900 tabular-nums mt-0.5 block">
                    {machine.deliveryDays}
                  </span>
                </div>
              </div>

              {/* Bread Applications */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500">کاربرد و نوع نان قابل تولید</h3>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">
                  {machine.breadTypes.join(' · ')}
                </p>
              </div>

              {/* Technical Specifications Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">جدول مشخصات فنی</h3>
                  <span className="font-mono-tech text-xs text-slate-500">{machine.modelCode}</span>
                </div>
                <dl className="divide-y divide-slate-100">
                  {machine.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="px-4 py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                    >
                      <dt className="text-slate-600">{spec.label}</dt>
                      <dd className="font-semibold text-slate-900 text-left tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Primary Inquiry CTA */}
              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => onRequestQuote(machine)}
                  className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-orange-700 hover:bg-orange-800 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
                >
                  <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  <span>درخواست پیش‌فاکتور و مشاوره خرید این دستگاه</span>
                </button>

                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleCompare(machine.id)}
                    className={`flex-1 min-h-[44px] px-3 rounded-lg border text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      isCompared
                        ? 'bg-orange-50 border-orange-600 text-orange-800'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <GitCompareArrows className="w-4 h-4" />
                    <span>{isCompared ? 'حذف از مقایسه' : 'افزودن به مقایسه'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSave(machine.id)}
                    className={`flex-1 min-h-[44px] px-3 rounded-lg border text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      isSaved
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    <span>{isSaved ? 'ذخیره شده' : 'ذخیره دستگاه'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
