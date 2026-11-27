import React from 'react';
import { X, Trash2, Eye } from 'lucide-react';
import { BakeryMachine } from '../types/machine';

interface CompareModalProps {
  isOpen: boolean;
  machines: BakeryMachine[];
  onClose: () => void;
  onRemoveMachine: (id: string) => void;
  onOpenDetail: (machine: BakeryMachine) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  machines,
  onClose,
  onRemoveMachine,
  onOpenDetail,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-xs sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-white sm:rounded-2xl rounded-t-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 id="compare-modal-title" className="text-lg font-bold text-slate-900">
              مقایسه فنی دستگاه‌های انتخاب‌شده
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {machines.length.toLocaleString('fa-IR')} دستگاه در حال مقایسه (حداکثر ۳ دستگاه)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن مقایسه"
            className="min-h-[40px] min-w-[40px] rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {machines.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              هنوز دستگاهی برای مقایسه انتخاب نشده است. از کارت هر محصول دکمه مقایسه را بزنید.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="py-3 px-4 text-right font-semibold text-slate-500 w-44">
                      شاخص مقایسه
                    </th>
                    {machines.map((m) => (
                      <th key={m.id} className="py-3 px-4 text-right align-top min-w-[190px]">
                        <div className="space-y-2">
                          <img
                            src={m.primaryImage}
                            alt={m.name}
                            referrerPolicy="no-referrer"
                            className="w-full aspect-[4/3] object-cover rounded-lg border border-slate-200"
                          />
                          <div className="font-mono-tech text-xs text-orange-700">
                            {m.modelCode}
                          </div>
                          <div className="font-bold text-slate-900 leading-snug">{m.name}</div>
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onOpenDetail(m);
                              }}
                              className="min-h-[36px] px-2.5 rounded-md bg-slate-900 text-white text-xs font-medium inline-flex items-center gap-1 hover:bg-slate-800 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>جزئیات</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemoveMachine(m.id)}
                              aria-label={`حذف ${m.name} از مقایسه`}
                              className="min-h-[36px] min-w-[36px] rounded-md border border-slate-200 text-slate-500 hover:text-red-700 hover:border-red-200 flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-600">دسته‌بندی</td>
                    {machines.map((m) => (
                      <td key={m.id} className="py-3 px-4 text-slate-900">
                        {m.categoryLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-600">ظرفیت تولید</td>
                    {machines.map((m) => (
                      <td key={m.id} className="py-3 px-4 font-semibold text-slate-900 tabular-nums">
                        {m.capacitySummary}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-600">نوع سوخت / انرژی</td>
                    {machines.map((m) => (
                      <td key={m.id} className="py-3 px-4 text-slate-900">
                        {m.fuelTypes.join('، ')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-600">توان مصرفی</td>
                    {machines.map((m) => (
                      <td key={m.id} className="py-3 px-4 text-slate-900 tabular-nums">
                        {m.powerRating}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-600">نان‌های قابل پخت</td>
                    {machines.map((m) => (
                      <td key={m.id} className="py-3 px-4 text-slate-900">
                        {m.breadTypes.join('، ')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-600">ابعاد (سانتی‌متر)</td>
                    {machines.map((m) => (
                      <td key={m.id} className="py-3 px-4 font-mono-tech text-xs text-slate-900 tabular-nums">
                        {m.dimensions.widthCm} × {m.dimensions.depthCm} × {m.dimensions.heightCm}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-600">وزن دستگاه</td>
                    {machines.map((m) => (
                      <td key={m.id} className="py-3 px-4 text-slate-900 tabular-nums">
                        {m.dimensions.weightKg.toLocaleString('fa-IR')} کیلوگرم
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-600">گارانتی و تحویل</td>
                    {machines.map((m) => (
                      <td key={m.id} className="py-3 px-4 text-slate-900 tabular-nums">
                        {m.warrantyMonths.toLocaleString('fa-IR')} ماه · {m.deliveryDays}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
