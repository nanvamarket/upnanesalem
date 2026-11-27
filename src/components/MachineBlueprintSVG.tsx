import React from 'react';
import { BakeryMachine } from '../types/machine';

interface MachineBlueprintSVGProps {
  machine: BakeryMachine;
}

export const MachineBlueprintSVG: React.FC<MachineBlueprintSVGProps> = ({ machine }) => {
  const { widthCm, depthCm, heightCm, weightKg } = machine.dimensions;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-5 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div>
          <p className="text-xs font-medium text-slate-400">نقشه مهندسی و جانمایی ابعادی</p>
          <p className="text-sm font-semibold text-white mt-0.5">{machine.name}</p>
        </div>
        <span className="font-mono-tech text-xs text-orange-400">{machine.modelCode}</span>
      </div>

      <div className="mt-4">
        <svg
          viewBox="0 0 640 280"
          className="w-full h-auto"
          role="img"
          aria-label={`ابعاد فنی دستگاه ${machine.name}`}
        >
          <defs>
            <pattern id="blueprintGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#1E293B"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect width="640" height="280" fill="url(#blueprintGrid)" rx="8" />

          {/* Front Elevation Box */}
          <g transform="translate(80, 48)">
            <rect
              x="0"
              y="0"
              width="210"
              height="160"
              rx="6"
              fill="#0F172A"
              stroke="#94A3B8"
              strokeWidth="2"
            />
            <rect
              x="16"
              y="18"
              width="126"
              height="92"
              rx="4"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1.5"
            />
            {/* Inspection window / drum schematic */}
            <rect
              x="28"
              y="34"
              width="102"
              height="52"
              rx="3"
              fill="#0B1120"
              stroke="#EA580C"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            {/* Digital control panel */}
            <rect
              x="154"
              y="24"
              width="40"
              height="68"
              rx="3"
              fill="#1E293B"
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <circle cx="174" cy="74" r="6" fill="#EA580C" />
            <rect x="162" y="34" width="24" height="18" rx="2" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />

            {/* Base feet */}
            <rect x="14" y="160" width="20" height="12" fill="#475569" />
            <rect x="176" y="160" width="20" height="12" fill="#475569" />

            {/* Width Dimension Line */}
            <line x1="0" y1="194" x2="210" y2="194" stroke="#F97316" strokeWidth="1.5" />
            <line x1="0" y1="186" x2="0" y2="202" stroke="#F97316" strokeWidth="1.5" />
            <line x1="210" y1="186" x2="210" y2="202" stroke="#F97316" strokeWidth="1.5" />
            <text
              x="105"
              y="214"
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize="12"
              fontFamily="JetBrains Mono, Vazirmatn, sans-serif"
            >
              طول: {widthCm} cm
            </text>

            {/* Height Dimension Line */}
            <line x1="-26" y1="0" x2="-26" y2="172" stroke="#F97316" strokeWidth="1.5" />
            <line x1="-34" y1="0" x2="-18" y2="0" stroke="#F97316" strokeWidth="1.5" />
            <line x1="-34" y1="172" x2="-18" y2="172" stroke="#F97316" strokeWidth="1.5" />
            <text
              x="-34"
              y="88"
              textAnchor="end"
              fill="#F8FAFC"
              fontSize="11"
              fontFamily="JetBrains Mono, Vazirmatn, sans-serif"
            >
              {heightCm} cm
            </text>
          </g>

          {/* Side Profile Box */}
          <g transform="translate(380, 48)">
            <rect
              x="0"
              y="0"
              width="145"
              height="160"
              rx="6"
              fill="#0F172A"
              stroke="#94A3B8"
              strokeWidth="2"
            />
            <line x1="0" y1="36" x2="145" y2="36" stroke="#334155" strokeWidth="1.5" />
            <line x1="0" y1="126" x2="145" y2="126" stroke="#334155" strokeWidth="1.5" />
            <rect x="16" y="160" width="18" height="12" fill="#475569" />
            <rect x="111" y="160" width="18" height="12" fill="#475569" />

            {/* Depth Dimension Line */}
            <line x1="0" y1="194" x2="145" y2="194" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="0" y1="186" x2="0" y2="202" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="145" y1="186" x2="145" y2="202" stroke="#38BDF8" strokeWidth="1.5" />
            <text
              x="72"
              y="214"
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize="12"
              fontFamily="JetBrains Mono, Vazirmatn, sans-serif"
            >
              عرض (عمق): {depthCm} cm
            </text>
          </g>

          <text
            x="525"
            y="34"
            textAnchor="end"
            fill="#94A3B8"
            fontSize="11"
            fontFamily="Vazirmatn, sans-serif"
          >
            نمای جانبی
          </text>
          <text
            x="290"
            y="34"
            textAnchor="end"
            fill="#94A3B8"
            fontSize="11"
            fontFamily="Vazirmatn, sans-serif"
          >
            نمای روبرو
          </text>
        </svg>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div>
          <span className="text-slate-400 block">طول دستگاه</span>
          <span className="font-mono-tech font-semibold text-white tabular-nums">{widthCm} سانتی‌متر</span>
        </div>
        <div>
          <span className="text-slate-400 block">عرض (عمق)</span>
          <span className="font-mono-tech font-semibold text-white tabular-nums">{depthCm} سانتی‌متر</span>
        </div>
        <div>
          <span className="text-slate-400 block">ارتفاع کلی</span>
          <span className="font-mono-tech font-semibold text-white tabular-nums">{heightCm} سانتی‌متر</span>
        </div>
        <div>
          <span className="text-slate-400 block">وزن خالص</span>
          <span className="font-mono-tech font-semibold text-orange-400 tabular-nums">{weightKg.toLocaleString('fa-IR')} کیلوگرم</span>
        </div>
      </div>
    </div>
  );
};
