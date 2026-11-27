export type MachineCategory = 'all' | 'ovens' | 'mixers' | 'lines' | 'support';

export type BreadType =
  | 'سنگک'
  | 'بربری'
  | 'لواش و تافتون'
  | 'باگت و فانتزی'
  | 'نان تست و شیرینی';

export type FuelType = 'گازی' | 'برقی' | 'دوگانه‌سوز';

export type BakeryScale = 'کارگاهی' | 'صنعتی' | 'خط کامل';

export interface VideoChapter {
  id: string;
  title: string;
  startSec: number;
  durationSec: number;
  description: string;
  highlightMetric: string;
  sceneType: 'overview' | 'panel' | 'mechanism' | 'output';
  focusPoint: { x: number; y: number; zoom: number };
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  detailNote: string;
  objectPosition: string;
  scale?: number;
}

export interface MachineSpec {
  label: string;
  value: string;
}

export interface BakeryMachine {
  id: string;
  modelCode: string;
  name: string;
  category: Exclude<MachineCategory, 'all'>;
  categoryLabel: string;
  fuelTypes: FuelType[];
  scale: BakeryScale;
  breadTypes: BreadType[];
  capacitySummary: string;
  powerRating: string;
  warrantyMonths: number;
  deliveryDays: string;
  shortSummary: string;
  fullDescription: string;
  primaryImage: string;
  gallery: GalleryPhoto[];
  videoTitle: string;
  videoDurationSec: number;
  videoChapters: VideoChapter[];
  specs: MachineSpec[];
  highlights: string[];
  dimensions: {
    widthCm: number;
    depthCm: number;
    heightCm: number;
    weightKg: number;
  };
}

export interface InquiryRecord {
  id: string;
  customerName: string;
  phone: string;
  city: string;
  breadType: string;
  machineName: string;
  machineModel: string;
  notes: string;
  createdAt: string;
}
