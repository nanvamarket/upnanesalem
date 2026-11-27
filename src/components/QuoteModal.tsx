import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, PhoneCall, ClipboardList } from 'lucide-react';
import { BakeryMachine, InquiryRecord } from '../types/machine';

interface QuoteModalProps {
  isOpen: boolean;
  preselectedMachine: BakeryMachine | null;
  machines: BakeryMachine[];
  inquiries: InquiryRecord[];
  onClose: () => void;
  onSubmitInquiry: (record: Omit<InquiryRecord, 'id' | 'createdAt'>) => InquiryRecord;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  preselectedMachine,
  machines,
  inquiries,
  onClose,
  onSubmitInquiry,
}) => {
  const [viewMode, setViewMode] = useState<'form' | 'history'>('form');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [breadType, setBreadType] = useState('سنگک و بربری');
  const [selectedMachineId, setSelectedMachineId] = useState(machines[0]?.id ?? '');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(null);

  useEffect(() => {
    if (preselectedMachine) {
      setSelectedMachineId(preselectedMachine.id);
      setBreadType(preselectedMachine.breadTypes[0] ?? 'سنگک و بربری');
    }
    setSubmittedRecord(null);
    setError('');
    setViewMode('form');
  }, [preselectedMachine, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      setError('لطفاً نام و شماره تماس معتبر خود را وارد کنید.');
      return;
    }

    const chosen = machines.find((m) => m.id === selectedMachineId) ?? machines[0];
    const created = onSubmitInquiry({
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim() || 'ثبت نشده',
      breadType,
      machineName: chosen.name,
      machineModel: chosen.modelCode,
      notes: notes.trim(),
    });

    setSubmittedRecord(created);
    setCustomerName('');
    setPhone('');
    setCity('');
    setNotes('');
    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-xs sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white sm:rounded-2xl rounded-t-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 id="quote-modal-title" className="text-lg font-bold text-slate-900">
              درخواست مشاوره، قیمت و پیش‌فاکتور
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              کارشناسان مهندسی فروش کارخانه در کوتاه‌ترین زمان با شما تماس می‌گیرند
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن فرم"
            className="min-h-[40px] min-w-[40px] rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form vs Saved History Tabs */}
        <div className="px-6 pt-4">
          <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 w-full">
            <button
              type="button"
              onClick={() => setViewMode('form')}
              className={`flex-1 min-h-[38px] rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'form' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              <PhoneCall className="w-3.5 h-3.5 text-orange-700" aria-hidden="true" />
              <span>ثبت درخواست جدید</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('history')}
              className={`flex-1 min-h-[38px] rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'history' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5 text-orange-700" aria-hidden="true" />
              <span className="tabular-nums">
                سوابق درخواست ({inquiries.length.toLocaleString('fa-IR')})
              </span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {viewMode === 'history' ? (
            inquiries.length === 0 ? (
              <p className="py-10 text-center text-sm text-slate-500">
                هنوز درخواستی ثبت نکرده‌اید.
              </p>
            ) : (
              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900">{inq.machineName}</span>
                      <span className="font-mono-tech text-xs text-orange-700">{inq.machineModel}</span>
                    </div>
                    <div className="text-xs text-slate-600 flex flex-wrap gap-2">
                      <span>{inq.customerName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums" dir="ltr">
                        {inq.phone}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{inq.city}</span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      ثبت شده در {new Date(inq.createdAt).toLocaleDateString('fa-IR')}
                    </p>
                  </div>
                ))}
              </div>
            )
          ) : submittedRecord ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  درخواست شما با موفقیت ثبت شد
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  کد پیگیری: <span className="font-mono-tech font-semibold text-slate-900">{submittedRecord.id}</span>
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-right text-xs space-y-1.5 text-slate-700">
                <div>
                  دستگاه انتخابی: <strong className="text-slate-900">{submittedRecord.machineName}</strong>
                </div>
                <div>
                  شماره تماس ثبت‌شده: <strong className="text-slate-900 tabular-nums">{submittedRecord.phone}</strong>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[44px] rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
              >
                بازگشت به کاتالوگ محصولات
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-800">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    نام و نام خانوادگی *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثلاً: رضا محمدی"
                    className="w-full min-h-[42px] px-3.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-2 focus:outline-orange-700"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    شماره موبایل یا واتساپ *
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09123456789"
                    className="w-full min-h-[42px] px-3.5 rounded-lg border border-slate-300 text-sm text-slate-900 text-left tabular-nums focus:outline-2 focus:outline-orange-700"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    شهر / استان
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="مثلاً: تهران، اصفهان، مشهد"
                    className="w-full min-h-[42px] px-3.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-2 focus:outline-orange-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    نوع نان تولیدی
                  </label>
                  <select
                    value={breadType}
                    onChange={(e) => setBreadType(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-2 focus:outline-orange-700"
                  >
                    <option value="سنگک">سنگک</option>
                    <option value="بربری">بربری</option>
                    <option value="لواش و تافتون">لواش و تافتون</option>
                    <option value="باگت و فانتزی">باگت و فانتزی</option>
                    <option value="نان تست و شیرینی">نان تست و شیرینی</option>
                    <option value="راه‌اندازی خط کامل">راه‌اندازی خط کامل کارخانه</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  دستگاه مورد نظر
                </label>
                <select
                  value={selectedMachineId}
                  onChange={(e) => setSelectedMachineId(e.target.value)}
                  className="w-full min-h-[42px] px-3 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-2 focus:outline-orange-700"
                >
                  {machines.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.modelCode})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  توضیحات تکمیلی (متراژ مغازه، نوع سوخت، تیراژ روزانه)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="مثلاً: نیاز به مشاوره برای ابعاد سالن و نوع مشعل گازی یا دوگانه‌سوز دارم..."
                  className="w-full p-3 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-2 focus:outline-orange-700"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-xl bg-orange-700 hover:bg-orange-800 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                ثبت درخواست مشاوره و پیش‌فاکتور
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
