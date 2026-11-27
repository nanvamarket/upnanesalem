import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  Play,
  Bookmark,
  GitCompareArrows,
  ShieldCheck,
  Wrench,
  Factory,
  PhoneCall,
} from 'lucide-react';
import { BAKERY_MACHINES } from './data/machines';
import {
  BakeryMachine,
  BreadType,
  FuelType,
  InquiryRecord,
  MachineCategory,
} from './types/machine';
import { MachineCard } from './components/MachineCard';
import { MachineDetailModal } from './components/MachineDetailModal';
import { CompareModal } from './components/CompareModal';
import { QuoteModal } from './components/QuoteModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

const CATEGORY_TABS: { id: MachineCategory; label: string }[] = [
  { id: 'all', label: 'همه دستگاه‌ها' },
  { id: 'ovens', label: 'فرهای پخت' },
  { id: 'mixers', label: 'خمیرگیر و چانه‌گیر' },
  { id: 'lines', label: 'خطوط اتوماتیک' },
  { id: 'support', label: 'اتاق تخمیر و جانبی' },
];

const BREAD_FILTERS: { id: 'all' | BreadType; label: string }[] = [
  { id: 'all', label: 'همه انواع نان' },
  { id: 'سنگک', label: 'نان سنگک' },
  { id: 'بربری', label: 'نان بربری' },
  { id: 'لواش و تافتون', label: 'لواش و تافتون' },
  { id: 'باگت و فانتزی', label: 'باگت و فانتزی' },
  { id: 'نان تست و شیرینی', label: 'تست و شیرینی' },
];

const FUEL_FILTERS: { id: 'all' | FuelType; label: string }[] = [
  { id: 'all', label: 'همه انرژی‌ها' },
  { id: 'گازی', label: 'گازی' },
  { id: 'برقی', label: 'برقی' },
  { id: 'دوگانه‌سوز', label: 'دوگانه‌سوز' },
];

const SAVED_STORAGE_KEY = 'sanat_pokht_saved_ids_v1';
const INQUIRIES_STORAGE_KEY = 'sanat_pokht_inquiries_v1';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<MachineCategory>('all');
  const [activeBread, setActiveBread] = useState<'all' | BreadType>('all');
  const [activeFuel, setActiveFuel] = useState<'all' | FuelType>('all');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(() => {
    try {
      const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as InquiryRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [detailTarget, setDetailTarget] = useState<{
    machine: BakeryMachine;
    tab: 'video' | 'gallery' | 'blueprint';
  } | null>(null);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [quoteTarget, setQuoteTarget] = useState<{
    isOpen: boolean;
    machine: BakeryMachine | null;
  }>({ isOpen: false, machine: null });

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [inquiries]);

  const filteredMachines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BAKERY_MACHINES.filter((machine) => {
      if (activeCategory !== 'all' && machine.category !== activeCategory) return false;
      if (activeBread !== 'all' && !machine.breadTypes.includes(activeBread)) return false;
      if (activeFuel !== 'all' && !machine.fuelTypes.includes(activeFuel)) return false;
      if (showSavedOnly && !savedIds.includes(machine.id)) return false;
      if (!q) return true;

      const haystack = [
        machine.name,
        machine.modelCode,
        machine.categoryLabel,
        machine.shortSummary,
        machine.breadTypes.join(' '),
        machine.fuelTypes.join(' '),
        machine.capacitySummary,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [searchQuery, activeCategory, activeBread, activeFuel, showSavedOnly, savedIds]);

  const comparedMachines = useMemo(
    () => BAKERY_MACHINES.filter((m) => compareIds.includes(m.id)),
    [compareIds]
  );

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setActiveBread('all');
    setActiveFuel('all');
    setShowSavedOnly(false);
  };

  const handleSubmitInquiry = (
    payload: Omit<InquiryRecord, 'id' | 'createdAt'>
  ): InquiryRecord => {
    const newRecord: InquiryRecord = {
      ...payload,
      id: `SP-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    };
    setInquiries((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const flagshipMachine = BAKERY_MACHINES[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900">
      {/* Three-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-14 sm:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            صنعت پخت
          </a>

          {/* Zone 2: 4 Concise Single-Line Nav Links */}
          <nav
            aria-label="ناوبری اصلی"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#catalog"
              className="hover:text-slate-900 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              محصولات
            </a>
            <a
              href="#bread-finder"
              className="hover:text-slate-900 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              انتخاب بر اساس نان
            </a>
            <a
              href="#engineering"
              className="hover:text-slate-900 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              استاندارد ساخت
            </a>
            <a
              href="#support"
              className="hover:text-slate-900 hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              گارانتی و خدمات
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setQuoteTarget({ isOpen: true, machine: null })}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-orange-700 hover:bg-orange-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              درخواست مشاوره
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split Section */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Text & Actions Column */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-semibold text-orange-700">
                  تولیدکننده تخصصی ماشین‌آلات صنعتی نانوایی · استاندارد تمام استیل
                </p>

                <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-[1.25] text-balance">
                  کاتالوگ جامع دستگاه‌های پخت، خمیرگیر و خطوط اتوماتیک نانوایی
                </h1>

                <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl">
                  مشخصات فنی، تصاویر کارگاهی، نقشه ابعادی و فیلم عملکرد واقعی هر دستگاه را در یک جا ببینید، دستگاه مناسب نوع نان خود را پیدا کنید و نسخه قابل نصب را همیشه در موبایل خود داشته باشید.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#catalog"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-orange-700 hover:bg-orange-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>جستجوی محصول</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      setDetailTarget({ machine: flagshipMachine, tab: 'video' })
                    }
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-4 h-4 text-orange-700 fill-current" aria-hidden="true" />
                    <span>فیلم فر تونلی SP-RO400</span>
                  </button>

                  <PWAInstallButton variant="primary" />
                </div>
              </div>

              {/* Flagship Showcase Image Column */}
              <div className="lg:col-span-6">
                <div
                  onClick={() =>
                    setDetailTarget({ machine: flagshipMachine, tab: 'video' })
                  }
                  className="relative h-full min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 cursor-pointer group"
                >
                  <img
                    src={flagshipMachine.primaryImage}
                    alt={flagshipMachine.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-5 right-5 left-5 flex flex-wrap items-end justify-between gap-4 text-white">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-orange-400 font-mono-tech">
                        <span>{flagshipMachine.modelCode}</span>
                        <span aria-hidden="true">·</span>
                        <span>{flagshipMachine.capacitySummary}</span>
                      </div>
                      <h2 className="text-base sm:text-lg font-bold mt-1">
                        {flagshipMachine.name}
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-white/95 text-slate-900 text-xs font-bold whitespace-nowrap shrink-0">
                      <Play className="w-3.5 h-3.5 text-orange-700 fill-current" aria-hidden="true" />
                      <span>پخش فیلم عملکرد</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Manufacturing Proof Strip */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-2xl font-extrabold text-slate-900 tabular-nums">۶ مدل اصلی</p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  فر، خمیرگیر، چانه‌گیر، تخمیر و خط کامل
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-slate-900 tabular-nums">۲۴ تا ۳۶ ماه</p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  گارانتی بی‌قید و شرط کارخانه سازنده
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-slate-900 tabular-nums">استیل ۳۰۴</p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  بدنه بهداشتی مقاوم در برابر حرارت و رطوبت
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-slate-900 tabular-nums">نصب و آفلاین</p>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  دسترسی همیشگی به کاتالوگ روی موبایل
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Smart Catalog & Search Section */}
        <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                کاتالوگ ماشین‌آلات نانوایی
              </h2>
              <p className="text-sm text-slate-600 mt-1.5">
                بر اساس نام دستگاه، کد مدل، نوع نان یا سوخت مصرفی فیلتر کنید و فیلم و تصاویر هر مدل را ببینید.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowSavedOnly((s) => !s)}
                aria-pressed={showSavedOnly}
                className={`min-h-[42px] px-3.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                  showSavedOnly
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${showSavedOnly ? 'fill-current' : ''}`} />
                <span className="tabular-nums">
                  ذخیره‌شده ({savedIds.length.toLocaleString('fa-IR')})
                </span>
              </button>

              {compareIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsCompareOpen(true)}
                  className="min-h-[42px] px-3.5 rounded-lg bg-orange-700 hover:bg-orange-800 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <GitCompareArrows className="w-4 h-4" />
                  <span className="tabular-nums">
                    مقایسه ({compareIds.length.toLocaleString('fa-IR')})
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Search & Category Controls */}
          <div className="mt-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              {/* Search Box */}
              <div className="lg:col-span-5 relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجوی دستگاه، کد مدل (مثلاً SP-RO400) یا نوع نان..."
                  aria-label="جستجوی محصول"
                  className="w-full min-h-[44px] pr-10 pl-9 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-2 focus:outline-orange-700"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="پاک کردن جستجو"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md text-slate-400 hover:text-slate-700 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Category Segmented Tabs */}
              <div className="lg:col-span-7 flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                {CATEGORY_TABS.map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveCategory(tab.id)}
                      className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200/75'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bread Type & Fuel Filters */}
            <div
              id="bread-finder"
              className="pt-3 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                <span className="text-xs font-semibold text-slate-500 ml-1 shrink-0">
                  نوع نان:
                </span>
                {BREAD_FILTERS.map((b) => {
                  const active = activeBread === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setActiveBread(b.id)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                        active
                          ? 'bg-orange-50 border-orange-700 text-orange-800 font-semibold'
                          : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                      }`}
                    >
                      {b.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 shrink-0">
                <span className="text-xs font-semibold text-slate-500 ml-1 shrink-0">
                  انرژی:
                </span>
                {FUEL_FILTERS.map((f) => {
                  const active = activeFuel === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setActiveFuel(f.id)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                        active
                          ? 'bg-slate-900 border-slate-900 text-white font-semibold'
                          : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Results Count & Active Reset */}
          <div className="mt-5 flex items-center justify-between gap-4 text-xs text-slate-600">
            <span className="tabular-nums">
              نمایش {filteredMachines.length.toLocaleString('fa-IR')} دستگاه از{' '}
              {BAKERY_MACHINES.length.toLocaleString('fa-IR')} محصول موجود
            </span>
            {(searchQuery ||
              activeCategory !== 'all' ||
              activeBread !== 'all' ||
              activeFuel !== 'all' ||
              showSavedOnly) && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-orange-700 hover:text-orange-800 font-semibold cursor-pointer"
              >
                پاک کردن همه فیلترها
              </button>
            )}
          </div>

          {/* Product Grid */}
          {filteredMachines.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-12 text-center space-y-3">
              <p className="text-base font-bold text-slate-900">
                دستگاهی با این مشخصات پیدا نشد
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                فیلترهای نوع نان یا انرژی را تغییر دهید یا نام دستگاه را به شکل ساده‌تری جستجو کنید.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-2 min-h-[42px] px-5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
              >
                نمایش همه محصولات
              </button>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {filteredMachines.map((machine) => (
                <MachineCard
                  key={machine.id}
                  machine={machine}
                  isSaved={savedIds.includes(machine.id)}
                  isCompared={compareIds.includes(machine.id)}
                  onOpenDetail={(m, tab = 'gallery') => setDetailTarget({ machine: m, tab })}
                  onToggleSave={handleToggleSave}
                  onToggleCompare={handleToggleCompare}
                />
              ))}
            </div>
          )}
        </section>

        {/* Engineering Standards & Support Section */}
        <section
          id="engineering"
          className="bg-white border-t border-slate-200 py-12 sm:py-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                استاندارد تولید، نصب و پشتیبانی کارخانه
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                تمامی ماشین‌آلات پیش از ارسال در کارخانه زیر بار آزمایشی تست پخت و کنترل کیفیت می‌شوند.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-slate-200">
              <div className="space-y-2.5">
                <Factory className="w-6 h-6 text-orange-700" aria-hidden="true" />
                <h3 className="text-base font-bold text-slate-900">
                  ۰۱. طراحی سفارشی بر اساس فضای کارگاه
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  پیش از خرید می‌توانید نقشه ابعادی دقیق هر دستگاه را بررسی کنید و بر اساس متراژ مغازه یا سوله، خط تولید را انتخاب نمایید.
                </p>
              </div>

              <div className="space-y-2.5" id="support">
                <Wrench className="w-6 h-6 text-orange-700" aria-hidden="true" />
                <h3 className="text-base font-bold text-slate-900">
                  ۰۲. نصب در محل و آموزش اپراتور
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  تیم فنی کارخانه پس از تحویل، دستگاه را در سراسر کشور راه‌اندازی کرده و آموزش کامل کار با پنل دیجیتال را به پرسنل شما ارائه می‌دهد.
                </p>
              </div>

              <div className="space-y-2.5">
                <ShieldCheck className="w-6 h-6 text-orange-700" aria-hidden="true" />
                <h3 className="text-base font-bold text-slate-900">
                  ۰۳. تأمین فوری قطعات و گارانتی کتبی
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  تمامی تجهیزات دارای ۱۸ تا ۳۶ ماه گارانتی معتبر و ۱۰ سال خدمات پس از فروش با دسترسی مستقیم به قطعات یدکی اصلی هستند.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-base font-extrabold text-white">صنعت پخت</p>
            <p className="text-xs text-slate-400 mt-1">
              تولیدکننده ماشین‌آلات مدرن نانوایی و خطوط پخت تمام‌اتوماتیک · پشتیبانی سراسری
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <PWAInstallButton variant="subtle" />
            <button
              type="button"
              onClick={() => setQuoteTarget({ isOpen: true, machine: null })}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-orange-700 hover:bg-orange-600 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
              <span>مشاوره خرید و استعلام قیمت</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Offline Indicator */}
      <MachineDetailModal
        machine={detailTarget?.machine ?? null}
        initialTab={detailTarget?.tab ?? 'video'}
        isSaved={detailTarget ? savedIds.includes(detailTarget.machine.id) : false}
        isCompared={detailTarget ? compareIds.includes(detailTarget.machine.id) : false}
        onClose={() => setDetailTarget(null)}
        onToggleSave={handleToggleSave}
        onToggleCompare={handleToggleCompare}
        onRequestQuote={(m) => {
          setDetailTarget(null);
          setQuoteTarget({ isOpen: true, machine: m });
        }}
      />

      <CompareModal
        isOpen={isCompareOpen}
        machines={comparedMachines}
        onClose={() => setIsCompareOpen(false)}
        onRemoveMachine={(id) =>
          setCompareIds((prev) => prev.filter((item) => item !== id))
        }
        onOpenDetail={(m) => setDetailTarget({ machine: m, tab: 'gallery' })}
      />

      <QuoteModal
        isOpen={quoteTarget.isOpen}
        preselectedMachine={quoteTarget.machine}
        machines={BAKERY_MACHINES}
        inquiries={inquiries}
        onClose={() => setQuoteTarget({ isOpen: false, machine: null })}
        onSubmitInquiry={handleSubmitInquiry}
      />

      <OfflineIndicator />
    </div>
  );
}
