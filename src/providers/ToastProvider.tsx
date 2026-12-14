"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DURATION, EASE, MEDIA } from "@/motion.config";

type Toast = { id: number; message: string };
type ToastContextValue = { toast: (message: string) => void };

const ToastContext = createContext<ToastContextValue | null>(null);
const TOAST_LIFETIME_MS = 2400;

function ToastItem({ message, onDone }: { message: string; onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: MEDIA.motionOK, reduce: MEDIA.reduceMotion },
        (ctx) => {
          const reduce = Boolean(ctx.conditions?.reduce);
          const tl = gsap.timeline({ onComplete: onDone });
          tl.from(ref.current, {
            yPercent: reduce ? 0 : 120,
            autoAlpha: 0,
            duration: reduce ? DURATION.instant : DURATION.fast,
            ease: EASE.out,
          }).to(ref.current, {
            yPercent: reduce ? 0 : -40,
            autoAlpha: 0,
            duration: reduce ? DURATION.instant : DURATION.fast,
            ease: EASE.inOut,
            delay: TOAST_LIFETIME_MS / 1000,
          });
        },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="inverse label-mono rounded-full px-5 py-3 !text-on-inverse shadow-lg">
      {message}
    </div>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);

  const toast = useCallback((message: string) => {
    nextId.current += 1;
    const id = nextId.current;
    setToasts((list) => [...list, { id, message }]);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex flex-col items-center gap-2"
      >
        {toasts.map((t) => (
          <ToastItem key={t.id} message={t.message} onDone={() => setToasts((l) => l.filter((x) => x.id !== t.id))} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
