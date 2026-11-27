import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  Minimize2,
  Film,
  ChevronLeft,
} from 'lucide-react';
import { BakeryMachine } from '../types/machine';

interface MachineVideoTheaterProps {
  machine: BakeryMachine;
}

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const MachineVideoTheater: React.FC<MachineVideoTheaterProps> = ({ machine }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 1.5 | 2>(1);
  const [imageReady, setImageReady] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalDuration = machine.videoDurationSec;

  const activeChapterIndex = Math.max(
    0,
    machine.videoChapters.findIndex(
      (ch) => currentTime >= ch.startSec && currentTime < ch.startSec + ch.durationSec
    )
  );
  const activeChapter = machine.videoChapters[activeChapterIndex] ?? machine.videoChapters[0];

  // Reset playback when machine changes
  useEffect(() => {
    setCurrentTime(0);
    setIsPlaying(true);
    setImageReady(false);

    const img = new Image();
    img.src = machine.primaryImage;
    img.onload = () => {
      imageRef.current = img;
      setImageReady(true);
    };
  }, [machine.id, machine.primaryImage]);

  // Playback timer loop
  useEffect(() => {
    if (!isPlaying) return;
    let lastTs = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;
      setCurrentTime((prev) => {
        const next = prev + dt * playbackSpeed;
        if (next >= totalDuration) {
          return 0;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, playbackSpeed, totalDuration]);

  // Render animated video demonstration frame on HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = '#0B1120';
    ctx.fillRect(0, 0, width, height);

    const chapterProgress = Math.min(
      1,
      Math.max(0, (currentTime - activeChapter.startSec) / activeChapter.durationSec)
    );

    if (imageReady && imageRef.current) {
      const img = imageRef.current;
      const target = activeChapter.focusPoint;
      const smoothZoom = 1 + (target.zoom - 1) * (0.65 + 0.35 * Math.sin(chapterProgress * Math.PI));
      const panDriftX = Math.sin(currentTime * 0.45) * 0.025;
      const panDriftY = Math.cos(currentTime * 0.35) * 0.015;

      const focusX = Math.min(0.85, Math.max(0.15, target.x + panDriftX));
      const focusY = Math.min(0.85, Math.max(0.15, target.y + panDriftY));

      const imgAspect = img.width / img.height;
      const canvasAspect = width / height;
      let drawW = width * smoothZoom;
      let drawH = height * smoothZoom;

      if (imgAspect > canvasAspect) {
        drawW = drawH * imgAspect;
      } else {
        drawH = drawW / imgAspect;
      }

      const maxOffsetX = Math.max(0, drawW - width);
      const maxOffsetY = Math.max(0, drawH - height);
      const dx = -maxOffsetX * focusX;
      const dy = -maxOffsetY * focusY;

      ctx.drawImage(img, dx, dy, drawW, drawH);
    }

    // Measured cinematic gradient scrim for legibility
    const scrim = ctx.createLinearGradient(0, height * 0.45, 0, height);
    scrim.addColorStop(0, 'rgba(15, 23, 42, 0)');
    scrim.addColorStop(0.55, 'rgba(15, 23, 42, 0.55)');
    scrim.addColorStop(1, 'rgba(15, 23, 42, 0.92)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, width, height);

    // Subtle animated mechanical/thermal motion overlay depending on sceneType
    ctx.save();
    if (activeChapter.sceneType === 'mechanism') {
      // Thermal / mechanical flow vectors
      for (let i = 0; i < 6; i++) {
        const phase = ((currentTime * 0.7 + i * 0.17) % 1);
        const rx = width * (0.22 + phase * 0.56);
        const ry = height * (0.36 + Math.sin(phase * Math.PI * 2 + i) * 0.08);
        ctx.beginPath();
        ctx.arc(rx, ry, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(249, 115, 22, ${0.75 * Math.sin(phase * Math.PI)})`;
        ctx.fill();
      }
    } else if (activeChapter.sceneType === 'panel') {
      // Focus reticle around control interface
      const pulse = 0.7 + 0.3 * Math.sin(currentTime * 4);
      ctx.strokeStyle = `rgba(56, 189, 248, ${pulse * 0.75})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(width * 0.34, height * 0.2, width * 0.32, height * 0.36);
      ctx.setLineDash([]);
    } else if (activeChapter.sceneType === 'output') {
      // Conveyor directional ticks
      const offset = (currentTime * 48) % 40;
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.55)';
      ctx.lineWidth = 2;
      for (let x = 60 + offset; x < width - 60; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, height * 0.68);
        ctx.lineTo(x - 10, height * 0.68 - 6);
        ctx.moveTo(x, height * 0.68);
        ctx.lineTo(x - 10, height * 0.68 + 6);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Top-right corner engineering label (subtle, readable)
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.fillRect(width - 210, 18, 192, 34);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(width - 210, 18, 192, 34);
    ctx.fillStyle = '#F97316';
    ctx.font = '600 12px "JetBrains Mono", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${machine.modelCode}  ·  ${activeChapter.sceneType.toUpperCase()}`, width - 114, 40);
    ctx.restore();

    // Bottom overlay caption inside the video frame
    ctx.save();
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#F97316';
    ctx.font = '600 14px "Vazirmatn", sans-serif';
    ctx.fillText(activeChapter.highlightMetric, width - 28, height - 62);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 20px "Vazirmatn", sans-serif';
    ctx.fillText(activeChapter.title, width - 28, height - 30);
    ctx.restore();
  }, [currentTime, imageReady, activeChapter, machine.modelCode]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(Number(e.target.value));
  };

  const handleToggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      try {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } catch {
        // Ignore if blocked in sandboxed iframe
      }
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  return (
    <div ref={containerRef} className="rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
      <div className="relative aspect-[16/10] w-full bg-slate-950">
        <canvas
          ref={canvasRef}
          width={960}
          height={600}
          onClick={() => setIsPlaying((p) => !p)}
          className="w-full h-full object-cover cursor-pointer block"
        />

        {!isPlaying && (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label="پخش ویدیو"
            className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-orange-700/95 text-white flex items-center justify-center shadow-lg hover:bg-orange-600 transition-transform hover:scale-105 cursor-pointer"
          >
            <Play className="w-7 h-7 fill-current mr-0.5" />
          </button>
        )}
      </div>

      {/* Controls Bar */}
      <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 space-y-2.5">
        <div className="flex items-center gap-3" dir="ltr">
          <span className="font-mono-tech text-xs text-slate-300 tabular-nums w-11">
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={totalDuration}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label="نوار زمان ویدیو"
            className="flex-1 h-1.5 accent-orange-600 bg-slate-700 rounded-lg cursor-pointer"
          />
          <span className="font-mono-tech text-xs text-slate-400 tabular-nums w-11 text-right">
            {formatTime(totalDuration)}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="min-h-[40px] px-3.5 rounded-lg bg-orange-700 hover:bg-orange-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{isPlaying ? 'توقف' : 'پخش ویدیو'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setCurrentTime(0);
                setIsPlaying(true);
              }}
              aria-label="پخش از ابتدا"
              className="min-h-[40px] min-w-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                setPlaybackSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1))
              }
              className="min-h-[40px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono-tech text-xs font-semibold tabular-nums transition-colors cursor-pointer"
              aria-label="تغییر سرعت پخش"
            >
              {playbackSpeed}x
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-400">
              <Film className="w-3.5 h-3.5 text-orange-400" aria-hidden="true" />
              <span>{machine.videoTitle}</span>
            </span>
            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'خروج از تمام‌صفحه' : 'نمایش تمام‌صفحه'}
              className="min-h-[40px] min-w-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Chapter Selector Strip */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-2">
        {machine.videoChapters.map((ch, idx) => {
          const isActive = idx === activeChapterIndex;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                setCurrentTime(ch.startSec);
                setIsPlaying(true);
              }}
              className={`text-right p-2.5 rounded-lg border transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                isActive
                  ? 'bg-slate-900 border-orange-600/80 text-white'
                  : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:bg-slate-900 hover:border-slate-700'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-semibold">
                  <span className="font-mono-tech text-orange-400 tabular-nums">
                    ۰{idx + 1}.
                  </span>
                  <span className="truncate">{ch.title}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{ch.description}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0 text-[11px] font-mono-tech text-slate-400 tabular-nums">
                <span>{formatTime(ch.startSec)}</span>
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
