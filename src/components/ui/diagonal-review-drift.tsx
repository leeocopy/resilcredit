"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const alpha = (hex: string, a: number) =>
  hex +
  Math.round(a * 255)
    .toString(16)
    .padStart(2, "0");

type Family = {
  deep: string;
  mid: string;
  cloud: string;
  light: string;
  spot: [number, number];
};

const cloudy = ({ deep, mid, cloud, light, spot: [sx, sy] }: Family) =>
  [
    `radial-gradient(62% 54% at ${sx}% ${sy}%, ${alpha(light, 0.9)} 0%, ${alpha(light, 0.55)} 26%, ${alpha(light, 0.22)} 54%, ${alpha(light, 0.06)} 78%, ${alpha(light, 0)} 100%)`,
    `radial-gradient(72% 62% at ${100 - sx}% ${Math.min(100, sy + 28)}%, ${alpha(cloud, 0.9)} 0%, ${alpha(cloud, 0.4)} 45%, ${alpha(cloud, 0)} 92%)`,
    `radial-gradient(120% 105% at ${100 - sx}% ${Math.max(0, sy - 46)}%, ${mid} 0%, ${alpha(mid, 0.6)} 48%, ${alpha(mid, 0)} 100%)`,
    deep,
  ].join(", ");

type Tone = { surface: string; ink: string; dark: boolean };

const TONES = {
  paper: { surface: "#f6f7fa", ink: "#142D4E", dark: false },
  orange: {
    surface: cloudy({
      deep: "#d96b0f",
      mid: "#eb821c",
      cloud: "#F28C28",
      light: "#ffb969",
      spot: [30, 60],
    }),
    ink: "#ffffff",
    dark: true,
  },
  navy: {
    surface: cloudy({
      deep: "#0b1a30",
      mid: "#142D4E",
      cloud: "#1e4170",
      light: "#3665a3",
      spot: [70, 56],
    }),
    ink: "#ffffff",
    dark: true,
  },
  amber: {
    surface: cloudy({
      deep: "#dc841a",
      mid: "#eb9c34",
      cloud: "#f5b656",
      light: "#ffe0a3",
      spot: [72, 58],
    }),
    ink: "#142D4E",
    dark: false,
  },
  slate: {
    surface: cloudy({
      deep: "#142640",
      mid: "#1e3a5f",
      cloud: "#2d5282",
      light: "#4e7ab5",
      spot: [28, 60],
    }),
    ink: "#ffffff",
    dark: true,
  },
} satisfies Record<string, Tone>;

export type DriftTone = keyof typeof TONES;

export type DriftItem = {
  kind: "photo" | "stat" | "quote";
  tone: DriftTone;
  quote: string;
  name: string;
  role: string;
  image?: string;
  focus?: string;
  figure?: string;
  figureLabel?: string;
};

const BEND_RADIUS = 14;
const round = (n: number) => Math.round(n * 100) / 100;

function bentOutline(w: number, h: number) {
  const r = BEND_RADIUS;
  const b = Math.min(6, Math.max(2, w * 0.009));
  const i = 1;
  const [l, t, rt, bt] = [i, i + b, w - i, h - i - b];
  const pts = [
    `M ${l} ${round(t + r)}`,
    `A ${r} ${r} 0 0 1 ${l + r} ${round(t)}`,
    `Q ${round(w / 2)} ${round(i - b)} ${round(rt - r)} ${round(t)}`,
    `A ${r} ${r} 0 0 1 ${round(rt)} ${round(t + r)}`,
    `L ${round(rt)} ${round(bt - r)}`,
    `A ${r} ${r} 0 0 1 ${round(rt - r)} ${round(bt)}`,
    `Q ${round(w / 2)} ${round(h - i + b)} ${l + r} ${round(bt)}`,
    `A ${r} ${r} 0 0 1 ${l} ${round(bt - r)}`,
    "Z",
  ];
  return `path("${pts.join(" ")}")`;
}

const SHEEN =
  "linear-gradient(90deg, rgba(255,255,255,0) 6%, rgba(255,255,255,0.16) 32%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0) 66%)";
const SHADE =
  "linear-gradient(90deg, rgba(7,18,34,0.08) 0%, rgba(7,18,34,0) 16%, rgba(7,18,34,0) 60%, rgba(7,18,34,0.05) 78%, rgba(7,18,34,0.14) 100%)";

const SLOPE = 0.58;
const SPEED = 1.35;
const HOLD = 0.04;
const TILT = 40;

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const CARD_H = "h-[min(410px,76cqh,max(300px,50cqh))]";
const CARD_W = {
  photo:
    "w-[min(390px,84cqw)] @min-[560px]:w-[min(660px,74cqw)] @4xl:w-[min(660px,48cqw)]",
  stat: "w-[min(390px,84cqw)] @min-[560px]:w-[min(400px,58cqw)]",
  quote: "w-[min(390px,84cqw)] @min-[560px]:w-[min(400px,58cqw)]",
} as const;

function useBentOutline() {
  const ref = useRef<HTMLElement>(null);
  const [clip, setClip] = useState<string>();
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setClip(bentOutline(el.offsetWidth, el.offsetHeight));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, clip] as const;
}

function DriftCard({ item, fill }: { item: DriftItem; fill: boolean }) {
  const tone = TONES[item.tone];
  const [ref, clip] = useBentOutline();
  const muted = { opacity: tone.dark ? 0.78 : 0.65 };

  const byline = (
    <div className="text-[13px] leading-snug">
      <p className="font-bold tracking-wide uppercase text-[11px]">
        {item.name}
      </p>
      <p style={muted} className="text-xs mt-0.5">
        {item.role}
      </p>
    </div>
  );

  return (
    <article
      ref={ref}
      className={`relative isolate flex overflow-hidden rounded-[16px] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.45)] ${
        fill ? "h-full w-full" : "min-h-[340px] w-full"
      } ${
        item.kind === "photo"
          ? fill
            ? "flex-col p-2.5 @min-[560px]:flex-row-reverse"
            : "flex-col p-2.5"
          : "flex-col"
      }`}
      style={{ background: tone.surface, color: tone.ink, clipPath: clip }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ backgroundImage: SHEEN }}
      />

      {item.kind === "photo" && item.image ? (
        <>
          <img
            src={item.image}
            alt=""
            draggable={false}
            decoding="async"
            loading="lazy"
            style={{ objectPosition: item.focus }}
            className={`w-full shrink-0 select-none rounded-[10px] object-cover ${
              fill
                ? "h-[40%] @min-[560px]:h-full @min-[560px]:w-[46%]"
                : "aspect-[4/3]"
            }`}
          />
          <div className="flex flex-1 flex-col min-w-0 justify-between gap-3 px-3 pb-3 pt-3 @4xl:px-5 @4xl:py-5">
            <p className="font-sans font-bold text-[20px] leading-[1.18] tracking-tight @4xl:text-[26px]">
              {item.quote}
            </p>
            {byline}
          </div>
        </>
      ) : (
        <div className="flex flex-1 flex-col justify-between gap-3 p-6 @4xl:p-7">
          {item.kind === "stat" ? (
            <div>
              <p className="font-sans font-black text-[46px] leading-none tracking-tight @4xl:text-[68px]">
                {item.figure}
              </p>
              {item.figureLabel && (
                <p
                  className="mt-2 max-w-[26ch] text-[13px] font-semibold uppercase tracking-wider leading-snug"
                  style={muted}
                >
                  {item.figureLabel}
                </p>
              )}
              <p className="mt-4 font-sans font-bold text-[19px] leading-[1.22] @4xl:text-[22px]">
                {item.quote}
              </p>
            </div>
          ) : (
            <p className="font-sans font-bold text-[22px] leading-[1.2] tracking-tight @4xl:text-[27px]">
              {item.quote}
            </p>
          )}
          {byline}
        </div>
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: SHADE }}
      />
    </article>
  );
}

type Layout = {
  w: number;
  h: number;
  ux: number;
  uy: number;
  reach: number;
  depth: number;
  sizes: { w: number; h: number }[];
  starts: number[];
  total: number;
};

function measure(stage: HTMLElement, cards: (HTMLElement | null)[]): Layout {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  const run = w;
  const rise = h * SLOPE;
  const len = Math.hypot(run, rise);
  const ux = run / len;
  const uy = -rise / len;
  const gap = Math.min(76, Math.max(26, w * 0.048));
  const sizes = cards.map((el) => ({
    w: el?.offsetWidth ?? 0,
    h: el?.offsetHeight ?? 0,
  }));

  const starts = [0];
  for (let i = 1; i < sizes.length; i++) {
    const a = sizes[i - 1];
    const b = sizes[i];
    const sideways = ((a.w + b.w) / 2 + gap) / ux;
    const vertical = ((a.h + b.h) / 2 + gap) / -uy;
    starts.push(starts[i - 1] + Math.min(sideways, vertical));
  }
  return {
    w,
    h,
    ux,
    uy,
    reach: Math.max(360, w * 0.55),
    depth: Math.min(180, w * 0.12),
    sizes,
    starts,
    total: starts[starts.length - 1],
  };
}

function DriftingCard({
  item,
  index,
  shift,
  layout,
  cardRef,
}: {
  item: DriftItem;
  index: number;
  shift: MotionValue<number>;
  layout: Layout | null;
  cardRef: (el: HTMLDivElement | null) => void;
}) {
  const along = useTransform(shift, (s) =>
    layout ? s - layout.starts[index] : 0
  );
  const x = useTransform(along, (a) =>
    layout ? layout.w / 2 - layout.sizes[index].w / 2 + a * layout.ux : 0
  );
  const y = useTransform(along, (a) =>
    layout ? layout.h / 2 - layout.sizes[index].h / 2 + a * layout.uy : 0
  );
  const rotateX = useTransform(along, (a) => {
    if (!layout) return 0;
    const t = Math.max(-1, Math.min(1, a / layout.reach));
    return TILT * t * (2 - Math.abs(t));
  });
  const z = useTransform(along, (a) => {
    if (!layout) return 0;
    const t = Math.min(1, Math.abs(a) / layout.reach);
    return -layout.depth * t;
  });

  return (
    <motion.div
      ref={cardRef}
      className={`absolute left-0 top-0 will-change-transform ${CARD_H} ${CARD_W[item.kind]}`}
      style={{ x, y, z, rotateX, opacity: layout ? 1 : 0 }}
    >
      <DriftCard item={item} fill />
    </motion.div>
  );
}

export type DiagonalReviewDriftProps = {
  id?: string;
  items: DriftItem[];
  header: ReactNode;
  footer?: ReactNode;
  pageBg?: string;
  panelBg?: string;
  ariaLabel?: string;
};

export function DiagonalReviewDrift({
  id,
  items,
  header,
  footer,
  pageBg = "#ffffff",
  panelBg = "#071222",
  ariaLabel = "Preuves et vices de forme",
}: DiagonalReviewDriftProps) {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [layout, setLayout] = useState<Layout | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const shift = useTransform(scrollYProgress, (p) => {
    if (!layout) return 0;
    const t = Math.max(0, Math.min(1, (p - HOLD) / (1 - 2 * HOLD)));
    return t * layout.total;
  });

  useIsoLayoutEffect(() => {
    if (reduce) return;
    const stage = stageRef.current;
    if (!stage) return;
    const update = () => setLayout(measure(stage, cardRefs.current));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [reduce, items.length]);

  const trackHeight = layout
    ? Math.round(layout.h + layout.total / SPEED / (1 - 2 * HOLD))
    : undefined;

  if (reduce) {
    return (
      <section
        id={id}
        aria-label={ariaLabel}
        className="w-full px-3 py-4 md:px-5 md:py-6 font-sans"
        style={{ background: pageBg }}
      >
        <div
          ref={trackRef}
          className="rounded-[24px] px-5 py-16 md:px-12 md:py-24"
          style={{ background: panelBg }}
        >
          {header}
          <div className="mx-auto mt-14 grid max-w-[1100px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <div key={i} style={{ containerType: "inline-size" }}>
                <DriftCard item={item} fill={false} />
              </div>
            ))}
          </div>
          {footer && <div className="mt-14 flex justify-center">{footer}</div>}
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className="w-full px-3 py-4 md:px-5 md:py-6 font-sans"
      style={{ background: pageBg }}
    >
      <div
        className="relative overflow-clip rounded-[24px]"
        style={{ background: panelBg }}
      >
        <div className="px-6 pt-16 md:pt-24">{header}</div>

        <div
          ref={trackRef}
          className="relative"
          style={{ height: trackHeight ? `${trackHeight}px` : "480svh" }}
        >
          <div
            ref={stageRef}
            aria-hidden
            className="sticky top-0 h-[100svh] w-full"
            style={{
              containerType: "size",
              perspective: layout
                ? `${Math.max(1200, layout.w * 1.35)}px`
                : "1600px",
            }}
          >
            {items.map((item, i) => (
              <DriftingCard
                key={i}
                item={item}
                index={i}
                shift={shift}
                layout={layout}
                cardRef={(el) => {
                  cardRefs.current[i] = el;
                }}
              />
            ))}
          </div>

          <ul className="sr-only">
            {items.map((item, i) => (
              <li key={i}>
                {item.name}: {item.quote}
              </li>
            ))}
          </ul>
        </div>

        {footer && (
          <div className="relative z-10 px-6 pb-16 md:pb-24 flex justify-center">
            {footer}
          </div>
        )}
      </div>
    </section>
  );
}

export default DiagonalReviewDrift;

