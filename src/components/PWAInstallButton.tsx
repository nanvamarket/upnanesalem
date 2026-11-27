import React, { useState } from 'react';
import { Download, Smartphone, Share, PlusSquare, X, Check } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'primary' | 'subtle';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'primary' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          variant === 'primary'
            ? 'inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 cursor-pointer'
            : 'inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 cursor-pointer'
        }
      >
        <Download className="w-4 h-4 text-orange-500" aria-hidden="true" />
        <span>نصب نسخه اپلیکیشن</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5 text-orange-400" aria-hidden="true" />
                </div>
                <div>
                  <h3 id="pwa-guide-title" className="text-base font-bold text-slate-900">
                    نصب کاتالوگ صنعت پخت روی دستگاه شما
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    دسترسی سریع و بدون نیاز به اینترنت به تصاویر و مشخصات
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="بستن راهنما"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-5 space-y-3 text-sm text-slate-700 border-t border-slate-100 pt-4">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-800 font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    ۱
                  </span>
                  <span>
                    در نوار پایین مرورگر سافاری، دکمه اشتراک‌گذاری{' '}
                    <Share className="inline w-4 h-4 text-orange-700 mx-0.5" aria-hidden="true" /> را لمس کنید.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-800 font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    ۲
                  </span>
                  <span>
                    به پایین اسکرول کرده و گزینه{' '}
                    <strong className="text-slate-900">Add to Home Screen</strong>{' '}
                    <PlusSquare className="inline w-4 h-4 text-orange-700 mx-0.5" aria-hidden="true" /> را انتخاب کنید.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-800 font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    ۳
                  </span>
                  <span>
                    روی <strong className="text-slate-900">Add</strong> بزنید تا آیکون کاتالوگ به صفحه اصلی اضافه شود.
                  </span>
                </li>
              </ol>
            ) : (
              <div className="mt-5 space-y-3 text-sm text-slate-700 border-t border-slate-100 pt-4">
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-1" aria-hidden="true" />
                  <p>
                    در مرورگر کروم یا اج، از منوی بالای صفحه (یا آیکون نصب در نوار آدرس) گزینه{' '}
                    <strong className="text-slate-900">Install App / نصب برنامه</strong> را انتخاب کنید.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-1" aria-hidden="true" />
                  <p>
                    در گوشی اندروید، از منوی سه‌نقطه مرورگر گزینه{' '}
                    <strong className="text-slate-900">Add to Home screen</strong> را لمس نمایید.
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full min-h-[44px] rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              متوجه شدم
            </button>
          </div>
        </div>
      )}
    </>
  );
};
