"use client";

import { useRef } from "react";
import { Flip, gsap, useGSAP } from "@/lib/gsap";
import { inter } from "@/lib/fonts";
import { EASE, MEDIA } from "@/motion.config";

/** BeeHub tokens used inside the demo (content colours, not site UI). */
const BH = { orange: "#F57F17", text: "#1F1E1E", body: "#5B5654", border: "#C9C5C4", bg: "#FEFEFE", page: "#EFEDED" };

const LEVELS = [
  { name: "Atoms", body: "The smallest usable pieces, built straight from tokens.", parts: "Buttons · Toggles · Icons · Status chips · Avatars · Star rating" },
  { name: "Molecules", body: "Atoms joined to do one job: a label, field and helper text.", parts: "Input fields · Dropdowns · Search · Nav items · Tooltips · Stepper" },
  { name: "Organisms", body: "Self-contained sections of an interface, made of molecules.", parts: "Side nav · Top bar · Tables · Cards · Dialogs · Notifications · Charts" },
  { name: "Templates", body: "The page skeleton: shell and grid, before real content.", parts: "Layout · Spacing guideline · Mobile frame" },
] as const;

const CHIPS = [
  { label: "#F57F17", swatch: true, x: "6%", y: "10%", r: -12 },
  { label: "Aa · 12/600", x: "64%", y: "8%", r: 8 },
  { label: "8px gap", x: "12%", y: "72%", r: 6 },
  { label: "→ icon", x: "72%", y: "70%", r: -8 },
  { label: "h 44", x: "40%", y: "84%", r: 4 },
  { label: "radius 8", x: "80%", y: "38%", r: -5 },
] as const;

/** Scroll length of the pinned sequence, in viewport heights. */
const PIN_LENGTH = 3;

/**
 * Scrubbed-timeline beats (relative units, not seconds — scroll distance maps onto them).
 * atoms→button at 0.2, button→form at 1.4, form→screen at 2.7.
 */
const BEAT = {
  fit: 1,
  fade: 0.3,
  chrome: 0.5,
  screenChrome: 0.6,
  hold: 0.4,
  stagger: 0.08,
  screenStagger: 0.06,
  atoms: 0.2,
  buttonReady: 0.95,
  form: 1.4,
  formDocked: 2.4,
  screen: 2.7,
} as const;

function Button({ id }: { id: string }) {
  return (
    <span
      data-btn={id}
      className="inline-flex h-11 items-center gap-2 rounded-lg px-5 text-[12px] font-semibold text-white"
      style={{ background: BH.orange }}
    >
      Next <span aria-hidden="true">→</span>
    </span>
  );
}

/**
 * Pinned scroll sequence (desktop + motion): token chips Flip into a button, the button docks into a form,
 * the form docks into a full screen mock. Elsewhere: a static four-level breakdown.
 */
export function AtomicSequence() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.desktopMotion, () => {
        const el = root.current;
        if (!el) return;
        const q = gsap.utils.selector(el);
        let tl: gsap.core.Timeline | null = null;

        const build = (): void => {
          const chips = q<HTMLElement>("[data-chip]");
          const btnA = q<HTMLElement>("[data-btn='a']")[0];
          const btnB = q<HTMLElement>("[data-btn='b']")[0];
          const form = q<HTMLElement>("[data-form]")[0];
          const slot = q<HTMLElement>("[data-screen-slot]")[0];
          if (!btnA || !btnB || !form || !slot) return;

          // Measure every fit first (untransformed layout), then assemble the timeline.
          const toButton = chips.map((c) => Flip.fit(c, btnA, { scale: true, duration: BEAT.fit, ease: EASE.inOut }) as gsap.core.Tween);
          const toForm = Flip.fit(btnA, btnB, { scale: true, duration: BEAT.fit, ease: EASE.inOut }) as gsap.core.Tween;
          const toScreen = Flip.fit(form, slot, { scale: true, duration: BEAT.fit, ease: EASE.inOut }) as gsap.core.Tween;

          tl = gsap.timeline({
            defaults: { ease: EASE.inOut },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: () => `+=${window.innerHeight * PIN_LENGTH}`,
              scrub: 1,
              pin: true,
              // Parent is a flex column, where ScrollTrigger would default pinSpacing to false.
              pinSpacing: true,
              onUpdate: (self) => {
                const step = Math.min(LEVELS.length - 1, Math.floor(self.progress * LEVELS.length));
                q("[data-level]").forEach((l, i) => l.toggleAttribute("data-active", i === step));
              },
            },
          });

          tl.set(btnA, { autoAlpha: 0 }, 0)
            .set(q("[data-form-chrome]"), { autoAlpha: 0 }, 0)
            .set(btnB, { autoAlpha: 0 }, 0)
            .set(q("[data-screen-chrome]"), { autoAlpha: 0 }, 0)
            // Atoms → Molecule (button)
            .add(toButton, BEAT.atoms)
            .to(chips, { autoAlpha: 0, duration: BEAT.fade }, BEAT.buttonReady)
            .to(btnA, { autoAlpha: 1, duration: BEAT.fade }, BEAT.buttonReady)
            // Molecule → Organism (form)
            .to(q("[data-form-chrome]"), { autoAlpha: 1, duration: BEAT.chrome, stagger: BEAT.stagger }, BEAT.form)
            .add(toForm, BEAT.form)
            .set(btnA, { autoAlpha: 0 }, BEAT.formDocked)
            .set(btnB, { autoAlpha: 1 }, BEAT.formDocked)
            // Organism → Template (screen)
            .to(q("[data-screen-chrome]"), { autoAlpha: 1, duration: BEAT.screenChrome, stagger: BEAT.screenStagger }, BEAT.screen)
            .add(toScreen, BEAT.screen)
            .to({}, { duration: BEAT.hold });
        };

        build();
        let timer = 0;
        const rebuild = (): void => {
          window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            tl?.scrollTrigger?.kill(true);
            tl?.kill();
            gsap.set(q("[data-chip], [data-btn], [data-form], [data-form-chrome], [data-screen-chrome]"), { clearProps: "all" });
            build();
          }, 250);
        };
        window.addEventListener("resize", rebuild);
        return () => {
          window.clearTimeout(timer);
          window.removeEventListener("resize", rebuild);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="atomic-root">
      {/* Desktop stage */}
      <div className="atomic-stage w-full gap-[var(--gutter)]" aria-hidden="true">
        <ol className="flex flex-col justify-center gap-[var(--space-5)]">
          {LEVELS.map((l, i) => (
            <li
              key={l.name}
              data-level
              data-active={i === 0 ? "" : undefined}
              className="border-l-2 border-rule pl-4 opacity-35 transition-opacity duration-[var(--dur-fast)] data-[active]:border-fg data-[active]:opacity-100"
            >
              <span className="label-mono">0{i + 1}</span>
              <p className="text-h3 font-semibold tracking-tight">{l.name}</p>
              <p className="text-[0.9rem] text-muted">{l.body}</p>
            </li>
          ))}
        </ol>

        <div
          className={`${inter.className} relative overflow-hidden rounded-card border border-rule`}
          style={{ aspectRatio: "16 / 10", background: BH.page, color: BH.text }}
        >
          {/* Template: screen chrome */}
          <div data-screen-chrome className="absolute inset-x-0 top-0 flex h-[9%] items-center justify-between border-b px-[2%]" style={{ background: BH.bg, borderColor: BH.border }}>
            <span className="text-[11px] font-bold" style={{ color: BH.orange }}>
              BeeHub
            </span>
            <span className="h-[46%] w-[24%] rounded-md border" style={{ borderColor: BH.border }} />
          </div>
          <div data-screen-chrome className="absolute bottom-0 left-0 flex w-[17%] flex-col gap-[6%] border-r px-[1.4%] pt-[3%]" style={{ top: "9%", background: BH.bg, borderColor: BH.border }}>
            {["Overview", "My Teams", "My Leave", "Attendance", "Performance"].map((n, i) => (
              <span
                key={n}
                className="truncate rounded-md px-2 py-1.5 text-[10px] font-medium"
                style={i === 0 ? { background: "#FFF1E4", color: BH.orange } : { color: BH.body }}
              >
                {n}
              </span>
            ))}
          </div>
          <div data-screen-chrome className="absolute right-[2%] bottom-[5%] left-[19%] flex flex-col gap-[6%] rounded-lg border p-[1.5%]" style={{ top: "58%", background: BH.bg, borderColor: BH.border }}>
            {[0, 1, 2].map((r) => (
              <div key={r} className="flex gap-[3%]">
                <span className="h-2 w-[22%] rounded" style={{ background: BH.page }} />
                <span className="h-2 w-[30%] rounded" style={{ background: BH.page }} />
                <span className="h-2 w-[14%] rounded-full" style={{ background: r === 1 ? "#FAC948" : "#CAFFC1" }} />
              </div>
            ))}
          </div>
          {/* Where the form lands */}
          <div data-screen-slot className="absolute left-[19%] w-[36%]" style={{ top: "13%", aspectRatio: "1.6" }} />

          {/* Organism: form (with its own docked button) */}
          <div
            data-form
            className="absolute top-1/2 left-1/2 flex w-[42%] -translate-x-1/2 -translate-y-1/2 flex-col gap-3 rounded-xl p-[3%]"
            style={{ aspectRatio: "1.6" }}
          >
            <div data-form-chrome className="absolute inset-0 rounded-xl border shadow-sm" style={{ background: BH.bg, borderColor: BH.border }} />
            <span data-form-chrome className="relative text-[13px] font-semibold">
              Email <span style={{ color: "#FF4B55" }}>*</span>
            </span>
            <span data-form-chrome className="relative flex h-11 items-center rounded-lg border px-3 text-[12px]" style={{ borderColor: BH.orange, color: BH.body }}>
              ashika@beehub.hr
            </span>
            <span data-form-chrome className="relative text-[10px]" style={{ color: BH.body }}>
              Helper text · we&apos;ll never share it
            </span>
            <span className="relative mt-auto self-end">
              <Button id="b" />
            </span>
          </div>

          {/* Molecule: standalone button */}
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Button id="a" />
          </span>

          {/* Atoms */}
          {CHIPS.map((c) => (
            <span
              key={c.label}
              data-chip
              className="absolute inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] shadow-sm"
              style={{ left: c.x, top: c.y, rotate: `${c.r}deg`, background: BH.bg, borderColor: BH.border }}
            >
              {"swatch" in c ? <span className="size-3 rounded-sm" style={{ background: BH.orange }} /> : null}
              {c.label}
            </span>
          ))}
        </div>
      </div>

      {/* Static fallback (mobile / reduced motion) — also the accessible version */}
      <ol className="atomic-fallback grid gap-[var(--gutter)] sm:grid-cols-2">
        {LEVELS.map((l, i) => (
          <li key={l.name} className="rounded-card border border-rule p-[var(--space-5)]">
            <span className="label-mono">0{i + 1}</span>
            <h3 className="mt-2 text-h3 font-semibold tracking-tight">{l.name}</h3>
            <p className="mt-1 text-muted">{l.body}</p>
            <p className="label-mono mt-3">{l.parts}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
