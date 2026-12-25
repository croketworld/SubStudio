import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { WorkspaceTab } from './TopBar';

export interface TutorialStepDef {
  id: keyof TranslationBundle['tutorial']['steps'];
  tab: WorkspaceTab;
  selector: string;
}

export const TUTORIAL_STEPS: TutorialStepDef[] = [
  { id: 'import', tab: 'editor', selector: '[data-tour="import-btn"]' },
  { id: 'settings', tab: 'editor', selector: '[data-tour="generation-settings"]' },
  { id: 'editor', tab: 'editor', selector: '[data-tour="subtitle-table"]' },
  { id: 'videoLoader', tab: 'preview', selector: '[data-tour="video-loader"]' },
  { id: 'previewStage', tab: 'preview', selector: '[data-tour="preview-stage"]' },
  { id: 'rawSrt', tab: 'raw', selector: '[data-tour="raw-srt"]' },
  { id: 'powershell', tab: 'powershell', selector: '[data-tour="ps-controls"]' },
  { id: 'download', tab: 'powershell', selector: '[data-tour="download-both"]' },
];

interface TutorialOverlayProps {
  t: TranslationBundle;
  isOpen: boolean;
  stepIndex: number;
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  onStepChange: (nextIndex: number) => void;
  onClose: () => void;
}

interface BoxRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const CALLOUT_WIDTH = 360;
const CALLOUT_MARGIN = 16;

export function TutorialOverlay({
  t,
  isOpen,
  stepIndex,
  activeTab,
  onSelectTab,
  onStepChange,
  onClose,
}: TutorialOverlayProps) {
  const step = TUTORIAL_STEPS[stepIndex] ?? TUTORIAL_STEPS[0];
  const [targetRect, setTargetRect] = useState<BoxRect | null>(null);
  const [cardHeight, setCardHeight] = useState<number>(210);
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Switch tab automatically when the current step lives on another page
  useEffect(() => {
    if (!isOpen) return;
    if (activeTab !== step.tab) {
      onSelectTab(step.tab);
    }
  }, [isOpen, step.tab, activeTab, onSelectTab]);

  const measureTarget = useCallback(() => {
    if (!isOpen) return;
    const el = document.querySelector(step.selector) as HTMLElement | null;
    if (!el) {
      setTargetRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    const pad = 6;
    setTargetRect({
      top: Math.max(4, r.top - pad),
      left: Math.max(4, r.left - pad),
      width: Math.min(window.innerWidth - 8, r.width + pad * 2),
      height: Math.min(window.innerHeight - 8, r.height + pad * 2),
    });
  }, [isOpen, step.selector]);

  // Scroll highlighted target into view and measure once tab has rendered
  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      const el = document.querySelector(step.selector) as HTMLElement | null;
      if (el) {
        const rect = el.getBoundingClientRect();
        const outOfView =
          rect.top < 72 || rect.bottom > window.innerHeight - 40;
        if (outOfView) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
      measureTarget();
      window.setTimeout(measureTarget, 260);
    }, 60);

    return () => window.clearTimeout(timer);
  }, [isOpen, stepIndex, activeTab, step.selector, measureTarget]);

  // Keep spotlight aligned on scroll / resize
  useEffect(() => {
    if (!isOpen) return;
    const handleUpdate = () => measureTarget();
    window.addEventListener('resize', handleUpdate);
    window.addEventListener('scroll', handleUpdate, true);
    return () => {
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('scroll', handleUpdate, true);
    };
  }, [isOpen, measureTarget]);

  // Measure actual callout card height for precise positioning
  useLayoutEffect(() => {
    if (cardRef.current) {
      setCardHeight(cardRef.current.getBoundingClientRect().height);
    }
  }, [isOpen, stepIndex, t]);

  // Keyboard navigation (ArrowLeft, ArrowRight, Escape)
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        if (stepIndex < TUTORIAL_STEPS.length - 1) onStepChange(stepIndex + 1);
        else onClose();
      } else if (e.key === 'ArrowLeft') {
        if (stepIndex > 0) onStepChange(stepIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, stepIndex, onStepChange, onClose]);

  if (!isOpen) return null;

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const cardW = Math.min(CALLOUT_WIDTH, vw - CALLOUT_MARGIN * 2);

  // Compute smart position for the floating box based on target location
  let cardTop = Math.max(CALLOUT_MARGIN, (vh - cardHeight) / 2);
  let cardLeft = Math.max(CALLOUT_MARGIN, (vw - cardW) / 2);

  if (targetRect) {
    const spaceRight = vw - (targetRect.left + targetRect.width);
    const spaceLeft = targetRect.left;
    const spaceBelow = vh - (targetRect.top + targetRect.height);
    const spaceAbove = targetRect.top;

    if (spaceBelow >= cardHeight + CALLOUT_MARGIN + 12) {
      cardTop = targetRect.top + targetRect.height + 14;
      cardLeft = targetRect.left + targetRect.width / 2 - cardW / 2;
    } else if (spaceRight >= cardW + CALLOUT_MARGIN + 12) {
      cardLeft = targetRect.left + targetRect.width + 16;
      cardTop = targetRect.top + Math.min(24, targetRect.height / 4);
    } else if (spaceLeft >= cardW + CALLOUT_MARGIN + 12) {
      cardLeft = targetRect.left - cardW - 16;
      cardTop = targetRect.top + Math.min(24, targetRect.height / 4);
    } else if (spaceAbove >= cardHeight + CALLOUT_MARGIN + 12) {
      cardTop = targetRect.top - cardHeight - 14;
      cardLeft = targetRect.left + targetRect.width / 2 - cardW / 2;
    } else {
      // Large element (e.g., full table or preview): dock cleanly near top-right corner
      cardTop = Math.max(72, targetRect.top + 16);
      cardLeft = vw - cardW - CALLOUT_MARGIN;
    }

    cardLeft = Math.max(CALLOUT_MARGIN, Math.min(cardLeft, vw - cardW - CALLOUT_MARGIN));
    cardTop = Math.max(CALLOUT_MARGIN, Math.min(cardTop, vh - cardHeight - CALLOUT_MARGIN));
  }

  const copy = t.tutorial.steps[step.id];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === TUTORIAL_STEPS.length - 1;

  return (
    <div
      className="fixed inset-0 z-50 pointer-events-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-step-title"
    >
      {/* Dimmed backdrop when target is missing */}
      {!targetRect && (
        <div
          className="fixed inset-0 bg-slate-950/60"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Spotlight cutout around the highlighted element */}
      {targetRect && (
        <div
          aria-hidden="true"
          className="fixed rounded-xl ring-2 ring-blue-500 dark:ring-sky-400 pointer-events-none transition-[top,left,width,height] duration-200 ease-out"
          style={{
            top: targetRect.top,
            left: targetRect.left,
            width: targetRect.width,
            height: targetRect.height,
            boxShadow: '0 0 0 9999px rgba(2, 6, 23, 0.62)',
          }}
        />
      )}

      {/* Floating tutorial callout box with lateral navigation arrows */}
      <div
        ref={cardRef}
        style={{ top: cardTop, left: cardLeft, width: cardW }}
        className="fixed z-10 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl"
      >
        <div className="px-4 pt-3.5 pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-medium text-blue-600 dark:text-sky-400 tabular-nums">
            {t.tutorial.stepOf(stepIndex + 1, TUTORIAL_STEPS.length)}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.tutorial.closeAria}
            className="p-1 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 flex items-center gap-2">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => onStepChange(Math.max(0, stepIndex - 1))}
            aria-label={t.tutorial.prevAria}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex-1 min-w-0 px-1 py-1">
            <h2
              id="tutorial-step-title"
              className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug"
            >
              {copy.title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {copy.body}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (isLast) onClose();
              else onStepChange(stepIndex + 1);
            }}
            aria-label={isLast ? t.tutorial.finish : t.tutorial.nextAria}
            className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 pb-3 pt-1 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {TUTORIAL_STEPS.map((s, idx) => (
              <span
                key={s.id}
                className={`h-1.5 rounded-full transition-all ${
                  idx === stepIndex
                    ? 'w-5 bg-blue-600 dark:bg-sky-400'
                    : 'w-1.5 bg-slate-200 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>

          {isLast && (
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-medium text-blue-600 dark:text-sky-400 hover:underline whitespace-nowrap"
            >
              {t.tutorial.finish}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
