"use client";

import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
  type Variants,
} from "motion/react";
import {
  ArrowRight,
  Check,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
  Target,
} from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { LiveDot, MockWindow, MonoLabel } from "@/components/mockups/window";
import { cn } from "@/lib/cn";
import { processSteps as steps } from "@/lib/content/process";

/** Seconds each step stays on screen while playing. */
const STEP_SECONDS = 6.5;
const EASE = [0.19, 1, 0.22, 1] as const;

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
/** A group that waits before its children rise in. */
const after = (delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: delay } },
});
const rise: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

/** The visitor's motion setting. False on the server, so hydration matches. */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = matchMedia(REDUCE_QUERY);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => matchMedia(REDUCE_QUERY).matches,
    () => false,
  );
}

/** True when scenes should appear in their finished state, without animating in. */
const StillContext = createContext(false);

/**
 * The process as a short film: one invoice-entry example followed from the
 * time audit to the live system. When it scrolls into view it plays through
 * once and stops on the result, rather than looping like a carousel. Picking a
 * step hands control to the visitor: autoplay stops and that scene plays.
 */
export function ProcessStage() {
  const reduce = usePrefersReducedMotion();
  const r = reduce;
  const rootRef = useRef<HTMLDivElement>(null);
  const entered = useInView(rootRef, { once: true, amount: 0.3 });
  const inView = useInView(rootRef, { amount: 0.25 });

  const [active, setActive] = useState(0);
  // null until the visitor chooses: then autoplay follows their motion setting.
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduce;
  const running = playing && inView && entered;
  const last = steps.length - 1;
  const [ended, setEnded] = useState(false);

  const progress = useMotionValue(0);

  useEffect(() => {
    if (!running) return;
    const controls = animate(progress, 1, {
      duration: STEP_SECONDS * (1 - progress.get()),
      ease: "linear",
      onComplete: () => {
        // The film ends on the result; the last bar stays full.
        if (active === last) {
          setChoice(false);
          setEnded(true);
          return;
        }
        progress.set(0);
        setActive(active + 1);
      },
    });
    return () => controls.stop();
  }, [active, last, running, progress]);

  /** The visitor picked a step: show it and stop advancing. */
  function select(index: number) {
    progress.set(0);
    setEnded(false);
    setChoice(false);
    setActive(index);
  }

  function togglePlay() {
    if (playing) {
      setChoice(false);
      return;
    }
    if (ended) {
      progress.set(0);
      setActive(0);
    }
    setEnded(false);
    setChoice(true);
  }

  const playLabel = playing
    ? "Pause the process animation"
    : ended
      ? "Replay the process animation"
      : "Play the process animation";

  return (
    <StillContext value={reduce}>
      <MotionConfig reducedMotion={reduce ? "always" : "never"}>
        <div
          ref={rootRef}
          className="mt-12 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-12"
        >
          {/* Stage */}
          <div className="relative isolate min-h-[22rem] overflow-hidden rounded-2xl border border-line bg-raised shadow-card sm:min-h-[27rem] lg:order-2 lg:col-span-7 lg:min-h-[30rem]">
            <StageBackdrop active={active} />

            <div className="absolute inset-x-5 top-4 z-10 flex items-center justify-between">
              <MonoLabel>
                <span aria-hidden="true">
                  Step {String(active + 1).padStart(2, "0")} ·{" "}
                  {steps[active]?.duration}
                </span>
              </MonoLabel>
              <div className="flex items-center gap-3">
                <span aria-hidden="true">
                  <MonoLabel>Example</MonoLabel>
                </span>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playLabel}
                  className="flex size-8 items-center justify-center rounded-full border border-line-strong bg-canvas/70 text-fg-1 backdrop-blur-md transition-[background-color,scale] duration-200 hover:bg-wash active:scale-95"
                >
                  {playing ? (
                    <Pause aria-hidden="true" size={13} strokeWidth={1.75} />
                  ) : ended ? (
                    <RotateCcw aria-hidden="true" size={13} strokeWidth={1.75} />
                  ) : (
                    <Play
                      aria-hidden="true"
                      size={13}
                      strokeWidth={1.75}
                      className="translate-x-px"
                    />
                  )}
                </button>
              </div>
            </div>

            <div aria-hidden="true" className="absolute inset-0">
              <AnimatePresence initial={false}>
                {entered && (
                  <motion.div
                    key={active}
                    initial={
                      r
                        ? false
                        : { opacity: 0, scale: 0.97, filter: "blur(10px)" }
                    }
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="absolute inset-0 flex items-center justify-center px-5 pt-14 pb-8 sm:px-10"
                  >
                    <Scene index={active} reduce={reduce} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Steps */}
          <ol className="flex flex-col lg:order-1 lg:col-span-5 lg:justify-center">
            {steps.map((step, index) => {
              const current = index === active;
              return (
                <li
                  key={step.name}
                  className="group relative rounded-lg py-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-accent lg:py-5"
                >
                  <div className="flex items-center gap-3 font-mono text-[11px] tracking-wide uppercase">
                    <span
                      className={cn(
                        "transition-colors duration-500",
                        current ? "text-accent" : "text-fg-3",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-fg-3">{step.name}</span>
                    <span className="ml-auto text-fg-3">{step.duration}</span>
                  </div>
                  <h3 className="mt-1.5 text-h4">
                    <button
                      type="button"
                      onClick={() => select(index)}
                      aria-current={current ? "step" : undefined}
                      className={cn(
                        "text-left transition-colors duration-500 after:absolute after:inset-0 focus-visible:outline-none",
                        current
                          ? "text-fg-1"
                          : "text-fg-3 group-hover:text-fg-2",
                      )}
                    >
                      {step.title}
                    </button>
                  </h3>
                  {/* On phones only the current step shows its sentence, so the stage and
                    the steps fit on one screen. */}
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 ease-out lg:grid-rows-[1fr]",
                      current ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p
                        className={cn(
                          "max-w-md pt-1.5 text-body transition-colors duration-500",
                          current ? "text-fg-2" : "text-fg-3",
                        )}
                      >
                        {step.description}
                      </p>
                      <p className="mt-2 flex items-center gap-2 font-mono text-[11px] tracking-wide text-fg-3 uppercase">
                        <Check
                          aria-hidden="true"
                          size={12}
                          strokeWidth={2}
                          className={cn("transition-colors duration-500", current ? "text-success" : "text-fg-3")}
                        />
                        <span>
                          You get: <span className={cn("transition-colors duration-500", current && "text-fg-2")}>{step.deliverable}</span>
                        </span>
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-line"
                  >
                    {current && (
                      <motion.span
                        style={{ scaleX: progress }}
                        className="block size-full origin-left bg-(image:--signal-gradient)"
                      />
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </MotionConfig>
    </StillContext>
  );
}

/** Soft colour that drifts to a new corner with each step. */
function StageBackdrop({ active }: { active: number }) {
  const spots = [
    { x: "-20%", y: "-30%" },
    { x: "45%", y: "-25%" },
    { x: "40%", y: "35%" },
    { x: "-15%", y: "30%" },
  ];
  const centre = { x: "0%", y: "0%" };
  const first = spots[active] ?? centre;
  const second = spots[(active + 2) % spots.length] ?? centre;
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <motion.div
        animate={first}
        transition={{ duration: 1.6, ease: EASE }}
        className="absolute top-1/4 left-1/4 size-[30rem] rounded-full bg-glow-violet opacity-25 blur-[110px]"
      />
      <motion.div
        animate={second}
        transition={{ duration: 1.6, ease: EASE }}
        className="absolute top-1/4 left-1/4 size-[22rem] rounded-full bg-glow-coral opacity-15 blur-[110px]"
      />
      <div className="absolute inset-0 hairlines [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
    </div>
  );
}

function Scene({ index, reduce }: { index: number; reduce: boolean }) {
  switch (index) {
    case 0:
      return <TimeAudit />;
    case 1:
      return <Prototype reduce={reduce} />;
    case 2:
      return <Releases />;
    default:
      return <LiveResult reduce={reduce} />;
  }
}

function Chip({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "accent";
}) {
  return (
    <motion.span
      variants={rise}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm backdrop-blur-md",
        tone === "accent"
          ? "border-accent/40 bg-accent-tint text-fg-1"
          : "border-line-strong bg-canvas/70 text-fg-2",
      )}
    >
      {children}
    </motion.span>
  );
}

// TODO(content): example figures, kept consistent with the benefits chart.
const audit = [
  { task: "Invoice entry", hours: 12 },
  { task: "Lead follow-up", hours: 8 },
  { task: "Weekly report", hours: 5 },
  { task: "Data clean-up", hours: 3 },
];

/** 1. Discover: hours per task are measured, and the best one is picked. */
function TimeAudit() {
  const r = useContext(StillContext);
  const max = Math.max(...audit.map((row) => row.hours));
  return (
    <motion.div
      variants={list}
      initial={r ? false : "hidden"}
      animate="show"
      className="flex w-full max-w-[31rem] flex-col items-center gap-4"
    >
      <motion.div variants={rise} className="w-full">
        <MockWindow
          title="Time audit"
          status={<MonoLabel>Hours a week</MonoLabel>}
        >
          <motion.ul variants={list} className="divide-y divide-line">
            {audit.map((row, i) => (
              <motion.li
                key={row.task}
                variants={rise}
                className="relative flex items-center gap-3 px-4 py-3"
              >
                {i === 0 && (
                  <motion.span
                    initial={r ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 0.6 }}
                    className="absolute inset-0 bg-accent-tint"
                  />
                )}
                <span className="relative w-28 shrink-0 truncate text-sm text-fg-2">
                  {row.task}
                </span>
                <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-wash">
                  <motion.span
                    initial={r ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      delay: 0.45 + i * 0.14,
                      duration: 1,
                      ease: EASE,
                    }}
                    style={{ width: `${(row.hours / max) * 100}%` }}
                    className={cn(
                      "block h-full origin-left rounded-full",
                      i === 0 ? "bg-accent" : "bg-fg-3",
                    )}
                  />
                </span>
                <span className="relative w-9 shrink-0 text-right font-mono text-xs text-fg-1">
                  {row.hours} h
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </MockWindow>
      </motion.div>
      <motion.div
        variants={after(1.7)}
        initial={r ? false : "hidden"}
        animate="show"
      >
        <Chip tone="accent">
          <Target size={14} strokeWidth={1.75} className="text-accent" />
          Start here: fastest payback
        </Chip>
      </motion.div>
    </motion.div>
  );
}

/** 2. Design: a prototype you can click, with the price and the target agreed. */
function Prototype({ reduce }: { reduce: boolean }) {
  const r = useContext(StillContext);
  const [clicked, setClicked] = useState(reduce);
  useEffect(() => {
    if (reduce) return;
    const timer = setTimeout(() => setClicked(true), 1900);
    return () => clearTimeout(timer);
  }, [reduce]);

  return (
    <motion.div
      variants={list}
      initial={r ? false : "hidden"}
      animate="show"
      className="flex w-full max-w-[31rem] flex-col items-center gap-4"
    >
      <motion.div variants={rise} className="w-full">
        <MockWindow
          title="Invoice inbox"
          status={
            <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-fg-3 uppercase">
              Prototype
            </span>
          }
        >
          <div className="grid grid-cols-[4.5rem_1fr] gap-4 p-4">
            <motion.div
              variants={list}
              className="space-y-2.5 border-r border-line pr-4"
            >
              {[100, 70, 85].map((w) => (
                <motion.span
                  key={w}
                  variants={rise}
                  style={{ width: `${w}%` }}
                  className="block h-2 rounded-full bg-wash"
                />
              ))}
            </motion.div>
            <motion.div variants={list} className="space-y-2">
              {[78, 62, 70].map((w, i) => (
                <motion.div
                  key={w}
                  variants={rise}
                  className="flex items-center gap-2.5 rounded-md border border-line px-2.5 py-2"
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      i === 1 ? "bg-warning" : "bg-success",
                    )}
                  />
                  <span
                    style={{ width: `${w}%` }}
                    className="h-2 rounded-full bg-line-strong"
                  />
                </motion.div>
              ))}
              <motion.div
                variants={rise}
                className="relative flex justify-end pt-1"
              >
                <motion.span
                  animate={
                    clicked && !reduce ? { scale: [1, 0.94, 1] } : undefined
                  }
                  transition={{ duration: 0.3 }}
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-sm font-ui transition-colors duration-300",
                    clicked
                      ? "bg-success/15 text-success"
                      : "bg-inverse text-on-inverse",
                  )}
                >
                  {clicked && <Check size={14} strokeWidth={2} />}
                  {clicked ? "Approved" : "Approve all"}
                </motion.span>
                {!reduce && (
                  <motion.span
                    initial={r ? false : { x: -150, y: 70, opacity: 0 }}
                    animate={{ x: -30, y: 14, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1, ease: EASE }}
                    className="absolute right-0 bottom-0 text-fg-1 drop-shadow"
                  >
                    <MousePointer2
                      size={18}
                      strokeWidth={1.5}
                      className="fill-fg-1"
                    />
                  </motion.span>
                )}
              </motion.div>
            </motion.div>
          </div>
        </MockWindow>
      </motion.div>
      <motion.div
        variants={after(2.2)}
        initial={r ? false : "hidden"}
        animate="show"
        className="flex flex-wrap justify-center gap-2"
      >
        <Chip>
          <Check size={14} strokeWidth={2} className="text-success" />
          Fixed price, agreed
        </Chip>
        <Chip>
          <Target size={14} strokeWidth={1.75} className="text-accent" />
          Goal: under 2 h a week
        </Chip>
      </motion.div>
    </motion.div>
  );
}

const releases = [
  { version: "v0.1", label: "Reads PDF invoices", week: "Week 3" },
  { version: "v0.2", label: "Matches suppliers", week: "Week 4" },
  { version: "v0.3", label: "Flags doubtful fields", week: "Week 5" },
  { version: "v1.0", label: "Ready for your team", week: "Week 6" },
];

/** 3. Build: a release every week, each one something to try. */
function Releases() {
  const r = useContext(StillContext);
  const step = 0.42;
  return (
    <motion.div
      variants={rise}
      initial={r ? false : "hidden"}
      animate="show"
      className="w-full max-w-[31rem]"
    >
      <MockWindow
        title="Releases"
        status={<MonoLabel>Invoice assistant</MonoLabel>}
      >
        <ol className="relative px-5 py-4">
          <span
            aria-hidden="true"
            className="absolute top-7 bottom-7 left-[1.9rem] w-px bg-line"
          >
            <motion.span
              initial={r ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                delay: 0.3,
                duration: step * (releases.length - 1),
                ease: "linear",
              }}
              className="block size-full origin-top bg-success/60"
            />
          </span>
          {releases.map((release, i) => {
            const last = i === releases.length - 1;
            return (
              <motion.li
                key={release.version}
                initial={r ? false : { opacity: 0.35 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * step, duration: 0.4 }}
                className="relative flex items-center gap-4 py-2.5"
              >
                <span className="relative flex size-5 shrink-0 items-center justify-center rounded-full border border-line-strong bg-raised ring-4 ring-raised">
                  <motion.span
                    initial={r ? false : { scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      delay: 0.3 + i * step,
                      duration: 0.45,
                      ease: EASE,
                    }}
                    className="absolute -inset-px flex items-center justify-center rounded-full bg-success text-canvas"
                  >
                    <Check size={12} strokeWidth={2.5} />
                  </motion.span>
                </span>
                <span className="font-mono text-xs text-fg-3">
                  {release.version}
                </span>
                <span className="truncate text-sm text-fg-1">
                  {release.label}
                </span>
                {last ? (
                  <motion.span
                    initial={r ? false : { opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 0.5 + releases.length * step,
                      duration: 0.5,
                      ease: EASE,
                    }}
                    className="ml-auto shrink-0 rounded-full bg-accent px-2.5 py-0.5 text-xs font-ui text-fg-1"
                  >
                    Try it
                  </motion.span>
                ) : (
                  <span className="ml-auto shrink-0 font-mono text-[11px] text-fg-3">
                    {release.week}
                  </span>
                )}
              </motion.li>
            );
          })}
        </ol>
      </MockWindow>
    </motion.div>
  );
}

/** 4. Launch: live, with the agreed number moving. */
function LiveResult({ reduce }: { reduce: boolean }) {
  const r = useContext(StillContext);
  const hours = useMotionValue(reduce ? 1.5 : 12);
  const shown = useTransform(hours, (value) => value.toFixed(1));
  useEffect(() => {
    if (reduce) return;
    const controls = animate(hours, 1.5, {
      delay: 0.5,
      duration: 1.8,
      ease: EASE,
    });
    return () => controls.stop();
  }, [hours, reduce]);

  return (
    <motion.div
      variants={list}
      initial={r ? false : "hidden"}
      animate="show"
      className="flex w-full max-w-[31rem] flex-col items-center gap-4"
    >
      <motion.div variants={rise} className="w-full">
        <MockWindow
          title="Invoice entry"
          status={
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-success uppercase">
              <LiveDot />
              Live
            </span>
          }
        >
          <div className="p-5">
            <MonoLabel>Hours a week</MonoLabel>
            <div className="mt-1 flex items-baseline gap-3">
              <motion.span className="text-[3.25rem] leading-none font-heading tracking-tight text-fg-1 tabular-nums">
                {shown}
              </motion.span>
              <span className="font-mono text-xs text-fg-3">from 12.0</span>
            </div>
            <svg
              viewBox="0 0 300 70"
              preserveAspectRatio="none"
              className="mt-4 h-16 w-full overflow-visible"
              fill="none"
            >
              <defs>
                <linearGradient id="live-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0"
                    stopColor="var(--accent)"
                    stopOpacity="0.28"
                  />
                  <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M0 8 L60 10 L100 8 L130 40 L170 58 L230 60 L300 61 L300 70 L0 70 Z"
                fill="url(#live-fill)"
                initial={r ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
              />
              <motion.path
                d="M0 8 L60 10 L100 8 L130 40 L170 58 L230 60 L300 61"
                stroke="var(--accent)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={r ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.5, duration: 1.8, ease: EASE }}
              />
            </svg>
          </div>
        </MockWindow>
      </motion.div>
      <motion.div
        variants={after(2.2)}
        initial={r ? false : "hidden"}
        animate="show"
        className="flex flex-wrap justify-center gap-2"
      >
        <Chip>
          <Check size={14} strokeWidth={2} className="text-success" />
          Team trained
        </Chip>
        <Chip>
          <ArrowRight size={14} strokeWidth={1.75} className="text-accent" />
          Next: lead follow-up
        </Chip>
      </motion.div>
    </motion.div>
  );
}
