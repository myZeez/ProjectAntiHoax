import { useEffect, useRef, useState } from "react";
import { animate, stagger } from "motion";
import { ArrowDown, Pause, Play, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* Open Peeps (CC0) crowd assets from DESAIN.md visual reference */
const ASSET = (id: string) =>
  `https://wbarljqnwyapytycfglm.supabase.co/storage/v1/object/public/canvas_assets/c5b084d7-d978-4942-8775-19c92226e9c1/${id}.svg`;

const PEEPS = [
  "381d6479-f5b5-49ca-82f3-474c87c62996",
  "9df39fca-20db-4273-bf7e-488d04a13321",
  "3c8ee64a-67b3-4a2c-84d5-c665c725e7c5",
  "3ccafa92-f479-4885-a6fb-0af92993b7f6",
  "735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0",
  "3f775475-8920-4f55-b7c1-16bf192a0b1f",
  "b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca",
  "4bd0452d-b321-4488-b57a-0c52dc73ceb1",
  "5d3553c5-a46f-4238-bcb5-02ff60b0f907",
  "6669baf9-e6d8-476b-abd4-e3d52517aee8",
  "2a2fffcb-9e4e-4610-a2ec-c2c334e29001",
  "742a5c0b-c77f-4ab3-96eb-dbca387f5ff8",
  "da0b3073-d6fd-46d2-a1f6-747fbfedf2b1",
  "d9738cd5-9685-47c4-9eab-e004c4d83776",
  "706557e0-8408-4b07-bcab-2968cf4c493e",
  "45a054f3-181d-4746-983d-12be5078e2f0",
  "38ab3806-883c-4868-9198-a1db96941d06",
  "6a165ed6-e6e5-4695-9aff-bd2cd51c4b1e",
  "c5d7e55b-3899-4297-8632-a5f6a186ac05",
  "25b3470e-e046-42f5-9b36-591d37e72d28",
].map(ASSET);

export type VerificationSignalTone = "caution" | "verified" | "danger" | "info";

export interface VerificationSignal {
  tag: string;
  tc: VerificationSignalTone;
  claim: string;
  lab: string;
  checkLine: string;
  rtag: string;
  rc: VerificationSignalTone;
  verdictText: string;
}

const DEFAULT_SIGNALS: VerificationSignal[] = [
  {
    tag: "Klaim viral",
    tc: "caution",
    claim: "Link daftar bansos Rp1,5 jt beredar di grup",
    lab: "AI · Cek sumber",
    checkLine: "Mencocokkan dengan rilis resmi kementerian —",
    rtag: "Menyesatkan",
    rc: "caution",
    verdictText: "Judul lama dipotong tanpa tautan resmi",
  },
  {
    tag: "Pesan berantai",
    tc: "danger",
    claim: "Seluruh ATM dimatikan serentak selama 72 jam",
    lab: "AI · Verifikasi",
    checkLine: "Memeriksa klarifikasi resmi Bank Indonesia —",
    rtag: "Tidak benar",
    rc: "danger",
    verdictText: "Dibantah resmi: layanan berjalan normal",
  },
  {
    tag: "Info publik",
    tc: "info",
    claim: "Jadwal akhir pekan beroperasi 05.00–23.00 WIB",
    lab: "AI · Telusuri",
    checkLine: "Membandingkan pengumuman resmi operator —",
    rtag: "Terverifikasi",
    rc: "verified",
    verdictText: "Sesuai jadwal resmi yang dipublikasikan",
  },
  {
    tag: "Screenshot",
    tc: "info",
    claim: "Aturan biaya baru berlaku mulai besok pagi",
    lab: "AI · Evaluasi",
    checkLine: "Menelusuri dokumen pendukung klaim —",
    rtag: "Belum pasti",
    rc: "info",
    verdictText: "Bukti belum cukup, cek sumber resminya",
  },
];

interface CrowdPerson {
  el: HTMLDivElement;
  pe: HTMLElement;
  hp: HTMLElement;
  img: HTMLImageElement;
  t: number;
  depth: number;
  w: number;
  h: number;
  dir: number;
  speed: number;
  x: number;
  v: number;
  state: "walk" | "locked" | "read";
  reached: boolean;
  ph: number;
  f: number;
  bob: number;
  px: number;
}

interface ActiveScanSlot {
  tip: HTMLDivElement;
  box: HTMLElement;
  p: CrowdPerson | null;
  d: VerificationSignal | null;
  t0: number;
  st: number;
  hx: number;
  ty: number;
  ly: number;
}

const HERO_CSS = `
.cb-hero {
  --base: #f7f8f5;
  --c1: #b5d98c;
  --c2: #8cc5a6;
  --c3: #c6e4f1;
  --c4: #eef5e2;
  --ac: 46, 125, 91;
  --route: rgb(var(--ac));
  --route2: #256b4c;
  --tint: #e7f1eb;
  --rline: #cfe4d8;
  position: relative;
  width: 100%;
  min-height: 820px;
  height: clamp(820px, 100dvh, 960px);
  overflow: hidden;
  background: var(--base);
  border-bottom: 1px solid var(--border);
}

.cb-hero .cb-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: var(--base);
}

.cb-hero .cb-bg i {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.19;
  will-change: transform;
}

.cb-hero .cb-b1 {
  left: -14%;
  top: 46%;
  width: 58%;
  height: 84%;
  background: var(--c1);
}

.cb-hero .cb-b2 {
  left: 24%;
  top: 56%;
  width: 54%;
  height: 76%;
  background: var(--c2);
}

.cb-hero .cb-b3 {
  right: -16%;
  top: 40%;
  width: 56%;
  height: 88%;
  background: var(--c3);
}

.cb-hero .cb-b4 {
  left: 52%;
  top: 50%;
  width: 26%;
  height: 36%;
  background: var(--c4);
}

@media (prefers-reduced-motion: no-preference) {
  .cb-hero:not([data-paused="true"]) .cb-b1 {
    animation: cb-d1 24s ease-in-out infinite alternate;
  }
  .cb-hero:not([data-paused="true"]) .cb-b2 {
    animation: cb-d2 28s ease-in-out infinite alternate;
  }
  .cb-hero:not([data-paused="true"]) .cb-b3 {
    animation: cb-d3 26s ease-in-out infinite alternate;
  }
  .cb-hero:not([data-paused="true"]) .cb-b4 {
    animation: cb-d2 20s ease-in-out infinite alternate-reverse;
  }
}

.cb-hero .cb-dome {
  position: absolute;
  left: -28%;
  right: -28%;
  top: -54%;
  height: 112%;
  border-radius: 50%;
  background: radial-gradient(
    closest-side,
    #ffffff 64%,
    rgba(255, 255, 255, 0.88) 78%,
    rgba(255, 255, 255, 0) 100%
  );
}

.cb-hero .cb-grain {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.05;
  pointer-events: none;
}

@keyframes cb-d1 {
  to { transform: translate(9%, -7%) scale(1.08); }
}
@keyframes cb-d2 {
  to { transform: translate(-8%, -5%) scale(1.1); }
}
@keyframes cb-d3 {
  to { transform: translate(-7%, 6%) scale(1.06); }
}

.cb-hero .cb-fx {
  position: absolute;
  z-index: 3;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.cb-hero .cb-content {
  position: relative;
  z-index: 6;
  padding-top: clamp(104px, 12vh, 132px);
  padding-inline: 16px;
  text-align: center;
}

.cb-hero .cb-h1 {
  font-family: var(--font-serif);
  font-optical-sizing: auto;
  font-size: clamp(2.45rem, 6.2vw, 4.85rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
  font-weight: 400;
  color: var(--foreground);
}

.cb-hero .cb-h1 .cb-w {
  display: inline-block;
}

.cb-hero .cb-h1 em {
  font-style: italic;
  color: var(--route);
}

.cb-hero .cb-ph {
  position: relative;
  display: inline-block;
  isolation: isolate;
}

.cb-hero .cb-ph::after {
  content: "";
  position: absolute;
  z-index: -1;
  left: -0.05em;
  right: -0.05em;
  bottom: 0.08em;
  height: 0.28em;
  border-radius: 0.08em;
  background: var(--rline);
  transform: scaleX(0);
  transform-origin: 0 50%;
  opacity: 0;
}

.cb-hero .cb-ph.hit::after {
  animation: cb-mark 1.8s cubic-bezier(0.5, 0, 0.2, 1);
}

.cb-hero .cb-ph.lit::after {
  transform: none;
  opacity: 1;
}

@keyframes cb-mark {
  0% { transform: scaleX(0); opacity: 1; }
  28% { transform: scaleX(1); opacity: 1; }
  76% { transform: scaleX(1); opacity: 1; }
  100% { transform: scaleX(1); opacity: 0; }
}

.cb-hero .cb-beacon {
  position: relative;
  z-index: 5;
  margin: 26px auto 0;
  width: 56px;
  height: 56px;
}

.cb-hero .cb-btile {
  width: 100%;
  height: 100%;
  border-radius: 16px;
  background: var(--route);
  color: #ffffff;
  display: grid;
  place-items: center;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.3),
    0 0 0 6px rgba(255, 255, 255, 0.65),
    0 0 0 7px rgba(var(--ac), 0.16),
    0 18px 34px -12px rgba(var(--ac), 0.72);
}

.cb-hero .cb-compose {
  position: relative;
  z-index: 5;
  height: 32px;
  margin-top: 12px;
  pointer-events: none;
}

.cb-hero .cb-cen {
  position: absolute;
  left: 50%;
  top: 0;
  transform: translateX(-50%);
  width: max-content;
  max-width: calc(100vw - 32px);
}

.cb-hero .cb-cbox {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 13px 0 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(41, 45, 41, 0.09);
  box-shadow: 0 14px 30px -14px rgba(30, 40, 35, 0.36);
  font-size: 12.5px;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transform: scale(0);
  transform-origin: 50% 0;
}

.cb-hero .cb-cbox .cb-lab {
  height: 20px;
  padding: 0 8px;
  border-radius: 999px;
  background: var(--tint);
  color: var(--route2);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  line-height: 20px;
  flex-shrink: 0;
}

.cb-hero .cb-caret {
  width: 1.5px;
  height: 14px;
  margin-left: -4px;
  background: var(--route);
  flex-shrink: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .cb-hero:not([data-paused="true"]) .cb-caret {
    animation: cb-blink 1s steps(1) infinite;
  }
}

@keyframes cb-blink {
  50% { opacity: 0; }
}

.cb-hero .cb-crowd {
  position: absolute;
  z-index: 2;
  left: 0;
  right: 0;
  bottom: 0;
  height: 320px;
  pointer-events: none;
}

.cb-hero .cb-pw {
  position: absolute;
  left: 0;
}

.cb-hero .cb-pe {
  width: 100%;
  height: 100%;
  will-change: transform;
  transform-origin: 50% 88%;
}

.cb-hero .cb-hp {
  position: relative;
  width: 100%;
  height: 100%;
}

.cb-hero .cb-pw img {
  display: block;
  width: 100%;
  height: 100%;
  transition: filter 0.45s, transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
}

.cb-hero .cb-ok {
  position: absolute;
  left: 64%;
  top: 8%;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--route);
  box-shadow: 0 0 0 2.5px #ffffff, 0 6px 12px -4px rgba(var(--ac), 0.55);
  display: grid;
  place-items: center;
  transform: scale(0);
  transition: transform 0.45s cubic-bezier(0.3, 1.7, 0.5, 1);
}

.cb-hero .cb-ok svg {
  width: 13px;
  height: 13px;
}

.cb-hero .cb-pw.done .cb-ok {
  transform: scale(1);
}

.cb-hero .cb-tip {
  position: absolute;
  z-index: 4;
  left: 0;
  top: 0;
  pointer-events: none;
  will-change: transform;
}

.cb-hero .cb-tip .cb-cen {
  top: auto;
  bottom: 0;
  left: 0;
}

.cb-hero .cb-tbox {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 35px;
  padding: 0 12px 0 7px;
  border-radius: 11px;
  background: #ffffff;
  border: 1px solid rgba(41, 45, 41, 0.09);
  box-shadow:
    0 16px 36px -14px rgba(30, 40, 35, 0.38),
    0 2px 6px -2px rgba(30, 40, 35, 0.1);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--foreground);
  white-space: nowrap;
  transform: scale(0);
  transform-origin: 50% 100%;
}

.cb-hero .cb-tbox::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -5px;
  width: 9px;
  height: 9px;
  margin-left: -5px;
  background: #ffffff;
  border-right: 1px solid rgba(41, 45, 41, 0.09);
  border-bottom: 1px solid rgba(41, 45, 41, 0.09);
  transform: rotate(45deg);
}

.cb-hero .cb-tbox.reply {
  font-weight: 500;
}

.cb-hero .cb-tg {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 7px;
  border-radius: 6px;
  font-size: 11.5px;
  font-weight: 600;
}

.cb-hero .cb-tg.caution {
  color: #875e15;
  background: #fbf4e4;
}

.cb-hero .cb-tg.verified {
  color: #1f6447;
  background: #e7f1eb;
}

.cb-hero .cb-tg.danger {
  color: #9e3838;
  background: #fbecec;
}

.cb-hero .cb-tg.info {
  color: #355879;
  background: #eaf1f7;
}

@media (max-width: 640px) {
  .cb-hero {
    min-height: 700px;
    height: auto;
    padding-bottom: 240px;
  }
  .cb-hero .cb-crowd {
    height: 240px;
  }
  .cb-hero .cb-tbox {
    font-size: 11.5px;
    height: 32px;
    padding: 0 10px 0 6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cb-hero .cb-ph.hit::after {
    animation: none;
  }
}
`;

export interface VerificationCrowdHeroProps {
  data?: VerificationSignal[];
  className?: string;
}

export function VerificationCrowdHero({
  data = DEFAULT_SIGNALS,
  className = "",
}: VerificationCrowdHeroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);

  const togglePause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      pausedRef.current = next;
      return next;
    });
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const $ = <T extends HTMLElement = HTMLElement>(selector: string) =>
      root.querySelector(selector) as T;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frozen = Boolean(navigator.webdriver) || prefersReducedMotion;
    const A: typeof animate | null = frozen ? null : animate;

    let seed = frozen ? 11 : (Math.random() * 1e9) | 0;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const ease = (k: number) =>
      k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

    const fx = $<HTMLCanvasElement>(".cb-fx");
    const g = fx.getContext("2d");
    if (!g) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const crowd = $(".cb-crowd");
    const btile = $(".cb-btile");
    const beacon = $(".cb-beacon");
    const cbox = $(".cb-cbox");
    const clab = $(".cb-cbox .cb-lab");
    const ctxt = $(".cb-cbox .cb-txt");

    let W = root.clientWidth;
    let H = root.clientHeight;
    let BY = 420;
    let TOP = H - crowd.clientHeight;
    let BH = crowd.clientHeight;

    const measure = () => {
      W = root.clientWidth;
      H = root.clientHeight;
      fx.width = Math.max(1, Math.floor(W * dpr));
      fx.height = Math.max(1, Math.floor(H * dpr));
      g.setTransform(dpr, 0, 0, dpr, 0, 0);

      const rootRect = root.getBoundingClientRect();
      const beaconRect = beacon.getBoundingClientRect();
      const crowdRect = crowd.getBoundingClientRect();

      BY = beaconRect.top - rootRect.top + beaconRect.height / 2;
      TOP = crowdRect.top - rootRect.top;
      BH = crowdRect.height;
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);

    const AC = "46, 125, 91";
    const COL = `rgb(${AC})`;
    const al = (o: number) => `rgba(${AC}, ${o})`;

    /* Build the walking internet crowd */
    const peopleCount = W < 640 ? 22 : 38;
    const P: CrowdPerson[] = [];
    crowd.innerHTML = "";

    const fade = (p: CrowdPerson) =>
      `blur(${Math.max(0, (74 - p.t) * 0.042).toFixed(2)}px) contrast(${(0.36 + 0.3 * p.depth).toFixed(2)}) brightness(${(1 / (0.68 + 0.15 * p.depth)).toFixed(2)})`;

    function place(p: CrowdPerson, anywhere: boolean) {
      const mobileScale = W < 640 ? 0.72 : 1;
      p.t = 32 + rnd() * 54;
      p.depth = (p.t - 32) / 54;
      p.w = (138 + (p.t - 32) * 2.4) * mobileScale;
      p.h = p.w * 1.35;
      p.dir = rnd() < 0.5 ? 1 : -1;
      p.speed = 98 / (13 + rnd() * 26);
      p.x = anywhere ? -4 + rnd() * 108 : p.dir > 0 ? -10 : 110;
      p.v = 1;
      p.state = "walk";
      p.reached = false;
      p.ph = rnd() * 6.283;
      p.f = 1.4 + p.speed * 0.2;
      p.bob = 0;
      p.px = (p.x / 100) * W;

      p.el.className = "cb-pw";
      p.el.style.cssText = `top:${p.t.toFixed(2)}%;width:${p.w.toFixed(1)}px;height:${p.h.toFixed(1)}px;z-index:${p.t | 0}`;
      p.img.src = PEEPS[(rnd() * PEEPS.length) | 0];
      p.img.style.filter = fade(p);
      p.img.style.transform = `scaleX(${p.dir})`;
    }

    for (let i = 0; i < peopleCount; i++) {
      const el = document.createElement("div");
      el.innerHTML =
        '<div class="cb-pe"><div class="cb-hp"><img alt="" draggable="false" decoding="async"><i class="cb-ok"><svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div></div>';
      crowd.appendChild(el);
      const pe = el.firstChild as HTMLElement;
      const hp = pe.firstChild as HTMLElement;
      const img = el.querySelector("img") as HTMLImageElement;
      const p: CrowdPerson = {
        el,
        pe,
        hp,
        img,
        t: 50,
        depth: 0.5,
        w: 150,
        h: 200,
        dir: 1,
        speed: 4,
        x: 50,
        v: 1,
        state: "walk",
        reached: false,
        ph: 0,
        f: 2,
        bob: 0,
        px: W / 2,
      };
      place(p, true);
      P.push(p);
    }

    const head = (p: CrowdPerson): [number, number] => [
      p.px,
      TOP + (BH * p.t) / 100 - p.h / 2 + p.h * 0.3 + p.bob,
    ];

    /* Up to 2 active verification beams on mobile, 3 on desktop */
    const maxSlots = W < 640 ? 2 : 3;
    const S: ActiveScanSlot[] = Array.from({ length: maxSlots }, () => {
      const tip = document.createElement("div");
      tip.className = "cb-tip";
      tip.innerHTML = '<div class="cb-cen"><div class="cb-tbox"></div></div>';
      root.appendChild(tip);
      return {
        tip,
        box: tip.querySelector(".cb-tbox") as HTMLElement,
        p: null,
        d: null,
        t0: 0,
        st: 0,
        hx: 0,
        ty: 0,
        ly: 0,
      };
    });

    let comp: { d: VerificationSignal; t0: number; n: number } | null = null;

    const pop = (el: HTMLElement, on: boolean) => {
      if (A) {
        A(
          el,
          { scale: on ? [0, 1] : [1, 0], opacity: on ? [0, 1] : [1, 0] },
          on
            ? { type: "spring", stiffness: 420, damping: 22 }
            : { duration: 0.2 },
        );
      } else {
        el.style.transform = `scale(${on ? 1 : 0})`;
        el.style.opacity = on ? "1" : "0";
      }
    };

    const setBubbleContent = (
      box: HTMLElement,
      tagClass: VerificationSignalTone,
      tagText: string,
      bodyText: string,
      isReply: boolean,
    ) => {
      box.className = isReply ? "cb-tbox reply" : "cb-tbox";
      box.textContent = "";
      const badge = document.createElement("span");
      badge.className = `cb-tg ${tagClass}`;
      badge.textContent = tagText;
      box.append(badge, document.createTextNode(bodyText));
    };

    const flip = (s: ActiveScanSlot) => {
      const d = s.d;
      if (!d) return;
      const applyReply = () => {
        setBubbleContent(s.box, d.rc, d.rtag, d.verdictText, true);
      };
      if (A) {
        A(s.box, { rotateX: [0, 90] }, { duration: 0.14, ease: "easeIn" }).then(
          () => {
            applyReply();
            A(
              s.box,
              { rotateX: [-90, 0] },
              { type: "spring", stiffness: 480, damping: 20 },
            );
          },
        );
      } else {
        applyReply();
      }
    };

    const hop = (p: CrowdPerson) => {
      if (A) {
        A(
          p.hp,
          { y: [0, -22, 0], scale: [1, 1.05, 1] },
          { duration: 0.58, ease: [0.3, 0, 0.3, 1] },
        );
      }
    };

    const bump = (k: number) => {
      if (A) {
        A(btile, { scale: [1, k, 1] }, { duration: 0.45, ease: [0.3, 0, 0.2, 1] });
      }
    };

    const hit = (cls: string) => {
      if (frozen) return;
      const el = root.querySelector(`.${cls}`) as HTMLElement | null;
      if (!el) return;
      el.classList.remove("hit");
      void el.offsetWidth;
      el.classList.add("hit");
    };

    let side = 1;
    let di = 0;
    let nextAt = 0.6;

    function pick(): CrowdPerson | null {
      const act = S.filter((s) => s.p).map((s) => s.p!.px);
      const cx = W / 2;
      const minGap = W < 640 ? 180 : 340;
      const ok = (p: CrowdPerson) => {
        if (p.state !== "walk" || p.reached || p.t < 47) return false;
        const f = p.px + ((p.dir * p.speed) / 100) * W * 2.2;
        return (
          p.px > W * 0.14 &&
          p.px < W * 0.86 &&
          f > W * 0.1 &&
          f < W * 0.9 &&
          Math.abs(p.px - cx) > (W < 640 ? 45 : 110) &&
          act.every((a) => Math.abs(a - p.px) > minGap)
        );
      };
      let candidates = P.filter(ok);
      const preferred = candidates.filter((p) => (p.px - cx) * side > 0);
      if (preferred.length) candidates = preferred;
      if (!candidates.length) return null;
      side = -side;
      return candidates[(rnd() * candidates.length) | 0];
    }

    function start(now: number) {
      const s = S.find((slot) => !slot.p);
      if (!s) {
        nextAt = now + 0.25;
        return;
      }
      const p = pick();
      if (!p) {
        nextAt = now + 0.3;
        return;
      }
      s.p = p;
      s.d = data[di++ % data.length];
      s.t0 = now;
      s.st = 0;
      s.ly = 0;
      nextAt = now + 2.5;
      p.state = "locked";
      p.el.style.zIndex = "200";
      p.img.style.filter = "none";
      p.img.style.transform = `scaleX(${p.dir}) scale(1.06)`;
    }

    /* Verification check-badge projectile (replaces cold-email envelope) */
    const drawCheckBadge = (x: number, y: number, rot: number, sc: number) => {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      g.scale(sc, sc);
      g.globalAlpha = 1;
      g.setLineDash([]);
      g.shadowColor = al(0.5);
      g.shadowBlur = 14;
      g.fillStyle = "#ffffff";
      g.strokeStyle = COL;
      g.lineWidth = 2;
      g.lineJoin = "round";
      g.lineCap = "round";

      // Rounded verification shield/card
      g.beginPath();
      g.roundRect(-13, -13, 26, 26, 7);
      g.fill();
      g.shadowBlur = 0;
      g.stroke();

      // Checkmark inside
      g.beginPath();
      g.moveTo(-5.5, 0.5);
      g.lineTo(-1.2, 4.8);
      g.lineTo(6.2, -4.2);
      g.stroke();
      g.restore();
    };

    function drawScanArc(
      s: ActiveScanSlot,
      a: number,
      now: number,
      hx: number,
      hy: number,
    ) {
      const p = s.p;
      if (!p || !g) return;
      const P0: [number, number] = [W / 2, BY];
      const P1: [number, number] = [
        (P0[0] + hx) / 2,
        Math.min(BY, hy) - (26 + Math.abs(hx - P0[0]) * 0.06),
      ];
      const B = (u: number): [number, number] => {
        const v = 1 - u;
        return [
          v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx,
          v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy,
        ];
      };
      const seg = (u0: number, u1: number, n: number) => {
        g.beginPath();
        for (let i = 0; i <= n; i++) {
          const q = B(u0 + ((u1 - u0) * i) / n);
          if (i) g.lineTo(q[0], q[1]);
          else g.moveTo(q[0], q[1]);
        }
        g.stroke();
      };

      g.strokeStyle = COL;
      g.lineCap = "round";

      if (a < 3.75) {
        const R = p.w * 0.27;
        const k = Math.min(1, a / 0.5);
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.translate(hx, hy);
        g.rotate(now * 1.15);
        g.globalAlpha = 0.88 * k;
        g.lineWidth = 2;
        g.setLineDash([R * 0.5, R * 0.285]);
        g.beginPath();
        g.arc(0, 0, R * (2.2 - 1.2 * e), 0, 6.2832);
        g.stroke();
        g.restore();
      }

      if (a < 6.2) {
        g.save();
        g.lineWidth = 1.2;
        if (a < 3.75) {
          g.globalAlpha = 0.55;
          g.setLineDash([3, 6]);
          g.lineDashOffset = -now * 24;
          seg(0, Math.min(1, a / 0.6), 28);
        } else {
          g.globalAlpha = 0.35 * Math.min(1, (6.2 - a) / 0.4);
          seg(0, 1, 28);
        }
        g.restore();
      }

      if (a >= 2.9 && a < 3.75) {
        const u = ease((a - 2.9) / 0.85);
        g.save();
        g.shadowColor = al(0.75);
        g.shadowBlur = 14;
        for (let i = 0; i < 14; i++) {
          const u1 = u - (0.44 * i) / 14;
          const u0 = u - (0.44 * (i + 1)) / 14;
          if (u1 <= 0) break;
          const f = 1 - i / 14;
          g.globalAlpha = f * 0.2;
          g.lineWidth = 14 * f;
          seg(Math.max(0, u0), u1, 3);
          g.globalAlpha = f * 0.9;
          g.lineWidth = 5 * f + 1;
          seg(Math.max(0, u0), u1, 3);
        }
        g.restore();
        const q = B(u);
        const q2 = B(Math.min(1, u + 0.02));
        const dx = q2[0] - q[0];
        drawCheckBadge(
          q[0],
          q[1],
          Math.atan2(q2[1] - q[1], Math.abs(dx) || 1e-6) *
            (dx >= 0 ? 1 : -1) *
            0.45,
          Math.min(1, (a - 2.9) / 0.15),
        );
      }

      if (a >= 3.75 && a < 4.4) {
        const k = (a - 3.75) / 0.65;
        const e = 1 - Math.pow(1 - k, 3);
        g.save();
        g.globalAlpha = 1 - k;
        g.lineWidth = 2.4;
        g.beginPath();
        g.arc(hx, hy, p.w * 0.2 + e * p.w * 0.3, 0, 6.2832);
        g.stroke();
        g.lineWidth = 1.8;
        for (let i = 0; i < 10; i++) {
          const an = (i / 10) * 6.2832 + s.t0;
          const r0 = p.w * 0.28 + e * p.w * 0.2;
          const r1 = r0 + 11 * (1 - k);
          g.beginPath();
          g.moveTo(hx + Math.cos(an) * r0, hy + Math.sin(an) * r0);
          g.lineTo(hx + Math.cos(an) * r1, hy + Math.sin(an) * r1);
          g.stroke();
        }
        g.restore();
      }

      if (a >= 5.3 && a < 6) {
        const u = 1 - ease((a - 5.3) / 0.7);
        g.save();
        for (let i = 0; i < 8; i++) {
          const u0 = u + (0.22 * i) / 8;
          const u1 = u + (0.22 * (i + 1)) / 8;
          if (u0 >= 1) break;
          g.globalAlpha = (1 - i / 8) * 0.68;
          g.lineWidth = 3 * (1 - i / 10);
          seg(u0, Math.min(1, u1), 3);
        }
        const q = B(u);
        g.globalAlpha = 1;
        g.shadowColor = al(0.75);
        g.shadowBlur = 12;
        g.fillStyle = COL;
        g.beginPath();
        g.arc(q[0], q[1], 5.5, 0, 6.2832);
        g.fill();
        g.shadowBlur = 0;
        g.fillStyle = "#ffffff";
        g.beginPath();
        g.arc(q[0], q[1], 2.2, 0, 6.2832);
        g.fill();
        g.restore();
      }
    }

    let mx = 0;
    let tmx = 0;
    const onMove = (e: PointerEvent) => {
      if (pausedRef.current) return;
      tmx = (e.clientX - root.getBoundingClientRect().left) / Math.max(1, W) - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    function tick(now: number, dt: number, draw: boolean) {
      mx += (tmx - mx) * Math.min(1, dt * 4);
      for (const p of P) {
        const tv = p.state === "walk" ? 1 : p.state === "locked" ? 0.45 : 0;
        p.v += (tv - p.v) * Math.min(1, dt * 5);
        p.x += p.dir * p.speed * p.v * dt;
        if ((p.x > 111 || p.x < -11) && p.state === "walk") place(p, false);
        const s = Math.sin(now * Math.PI * p.f + p.ph);
        p.bob = -Math.abs(s) * (1.4 + 2.3 * p.depth) * p.v;
        p.px = (p.x / 100) * W - mx * p.depth * W * 0.018;
        if (draw) {
          p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(1)}px,${(-p.h / 2 + p.bob).toFixed(1)}px,0) rotate(${(s * 0.65 * p.v).toFixed(2)}deg)`;
        }
      }

      if (now >= nextAt) start(now);
      if (draw && g) g.clearRect(0, 0, W, H);

      for (const s of S) {
        if (!s.p || !s.d) continue;
        const a = now - s.t0;
        const p = s.p;
        const d = s.d;

        if (s.st < 1 && a >= 0.9) {
          s.st = 1;
          setBubbleContent(s.box, d.tc, d.tag, d.claim, false);
          pop(s.box, true);
        }
        if (s.st < 2 && a >= 1.8) {
          s.st = 2;
          comp = { d, t0: now, n: -1 };
          clab.textContent = d.lab;
          ctxt.textContent = "";
          pop(cbox, true);
        }
        if (s.st < 3 && a >= 2.9) {
          s.st = 3;
          if (comp && comp.d === d) {
            pop(cbox, false);
            comp = null;
          }
          bump(1.14);
          hit("cb-p1");
        }
        if (s.st < 4 && a >= 3.75) {
          s.st = 4;
          p.state = "read";
          p.reached = true;
          p.img.style.filter = `drop-shadow(0 0 14px ${al(0.55)})`;
          hop(p);
        }
        if (s.st < 5 && a >= 4.45) {
          s.st = 5;
          flip(s);
          hit("cb-p2");
        }
        if (s.st < 6 && a >= 6) {
          s.st = 6;
          bump(1.08);
          p.el.classList.add("done");
        }
        if (s.st < 7 && a >= 6.7) {
          s.st = 7;
          pop(s.box, false);
          p.state = "walk";
          p.el.style.zIndex = String(p.t | 0);
          p.img.style.transform = `scaleX(${p.dir})`;
          p.img.style.filter = `drop-shadow(0 0 8px ${al(0.42)})`;
        }
        if (a >= 7.1) {
          s.p = null;
          s.d = null;
          continue;
        }
        if (draw) {
          const [hx, hy] = head(p);
          s.hx = hx;
          s.ty = hy - p.h * 0.21 - 14;
          let lift = 0;
          for (const o of S) {
            if (
              o !== s &&
              o.p &&
              o.t0 < s.t0 &&
              Math.abs(o.hx - hx) < 340 &&
              Math.abs(o.ty - s.ty) < 46
            ) {
              lift = -44;
            }
          }
          s.ly += (lift - s.ly) * Math.min(1, dt * 8);
          const clampedX = Math.max(130, Math.min(W - 130, hx));
          s.tip.style.transform = `translate(${clampedX.toFixed(1)}px,${(s.ty + s.ly).toFixed(1)}px)`;
          drawScanArc(s, a, now, hx, hy);
        }
      }

      if (comp) {
        const line = comp.d.checkLine;
        const n = Math.ceil(Math.min(1, (now - comp.t0) / 0.85) * line.length);
        if (n !== comp.n) {
          comp.n = n;
          ctxt.textContent = line.slice(0, n);
        }
      }
    }

    let raf = 0;
    if (frozen) {
      let i = 0;
      for (; i < 1500; i++) {
        tick(i / 60, 1 / 60, false);
        if (
          i > 420 &&
          S.filter((s) => s.p).length > 1 &&
          S.some(
            (s) => s.p && i / 60 - s.t0 > 3.32 && i / 60 - s.t0 < 3.4,
          )
        ) {
          break;
        }
      }
      tick(i / 60, 0, true);
      root.querySelector(".cb-p2")?.classList.add("lit");
    } else {
      animate(
        root.querySelectorAll(".cb-h1 .cb-w"),
        { opacity: [0, 1], y: [22, 0], filter: ["blur(8px)", "blur(0px)"] },
        { duration: 0.8, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.07) },
      );
      animate(
        root.querySelectorAll(".cb-kick, .cb-lead, .cb-ctas"),
        { opacity: [0, 1], y: [14, 0] },
        {
          duration: 0.75,
          ease: [0.2, 0.7, 0.2, 1],
          delay: stagger(0.09, { startDelay: 0.2 }),
        },
      );
      animate(
        btile,
        { scale: [0, 1] },
        { type: "spring", stiffness: 300, damping: 17, delay: 0.45 },
      );
      animate(crowd, { opacity: [0, 1] }, { duration: 0.85 });

      let last = performance.now();
      let now = 0;
      const loop = (ms: number) => {
        const dt = Math.min(0.25, Math.max(0, (ms - last) / 1000));
        last = ms;
        if (!pausedRef.current) {
          now += dt;
          tick(now, dt, true);
        }
        raf = window.requestAnimationFrame(loop);
      };
      raf = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      S.forEach((s) => s.tip.remove());
      crowd.innerHTML = "";
    };
  }, [data]);

  return (
    <section
      ref={rootRef}
      data-paused={isPaused ? "true" : undefined}
      aria-label="Pengantar CekBukti"
      className={cn("cb-hero", className)}
    >
      <style>{HERO_CSS}</style>

      {/* Ambient editorial background */}
      <div className="cb-bg" aria-hidden="true">
        <i className="cb-b1" />
        <i className="cb-b2" />
        <i className="cb-b3" />
        <i className="cb-b4" />
        <div className="cb-dome" />
        <svg className="cb-grain">
          <filter id="cb-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".8"
              numOctaves={2}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#cb-noise)" />
        </svg>
      </div>

      {/* Editorial Hero Content */}
      <div className="cb-content mx-auto max-w-4xl">
        <p className="cb-kick inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          <span
            className="size-1.5 rounded-full bg-primary ring-4 ring-primary/15"
            aria-hidden="true"
          />
          Verifikasi informasi berbasis bukti
        </p>

        <h1 className="cb-h1 mt-4">
          <span className="cb-ph cb-p1">
            <span className="cb-w">Periksa</span>{" "}
            <span className="cb-w">informasinya.</span>
          </span>{" "}
          <span className="cb-ph cb-p2">
            <em>
              <span className="cb-w">Pahami</span>{" "}
              <span className="cb-w">faktanya.</span>
            </em>
          </span>
        </h1>

        <p className="cb-lead mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Di tengah jutaan informasi yang beredar di internet, unggah screenshot
          atau foto untuk melihat klaim yang diperiksa, alasan, dan sumber
          referensi aslinya.
        </p>

        <div className="cb-ctas mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <a href="#upload-panel">
              Periksa informasi
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <a href="#cara-kerja">Pelajari cara kerja</a>
          </Button>
        </div>

        {/* Center Verification Beacon & Live Analysis Pill */}
        <div className="cb-beacon" aria-hidden="true">
          <div className="cb-btile">
            <ShieldCheck className="size-7" strokeWidth={2.2} />
          </div>
        </div>

        <div className="cb-compose" aria-hidden="true">
          <div className="cb-cen">
            <div className="cb-cbox">
              <span className="cb-lab" />
              <span className="cb-txt" />
              <i className="cb-caret" />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Animated Internet Crowd & Verification Beams */}
      <div className="cb-crowd" aria-hidden="true" />
      <canvas className="cb-fx" aria-hidden="true" />

      {/* Accessible Pause/Play control for continuous motion (WCAG 2.2.2) */}
      <button
        type="button"
        onClick={togglePause}
        className="absolute right-4 bottom-4 z-10 inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-soft backdrop-blur-sm transition-colors hover:bg-surface"
      >
        {isPaused ? (
          <>
            <Play className="size-3.5 text-primary" aria-hidden="true" />
            Putar animasi
          </>
        ) : (
          <>
            <Pause className="size-3.5 text-muted-foreground" aria-hidden="true" />
            Jeda animasi
          </>
        )}
      </button>
    </section>
  );
}
