import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { dashboard } from '../data/content';
import { useReveal, useStaggerReveal, useActiveInView } from '../hooks/useReveal';

gsap.registerPlugin(ScrollTrigger);

function StatCard({ label, value, suffix, active }: { label: string; value: number; suffix: string; active: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(value);
      return;
    }
    if (!active) {
      setDisplay(0);
      return;
    }
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: value,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => setDisplay(Math.round(obj.v)),
    });
    return () => { tween.kill(); };
  }, [active, value]);

  return (
    <div className="glass-card flex flex-col gap-2 p-7">
      <span className="text-[clamp(2rem,3.4vw,2.8rem)] font-semibold tracking-tight2 text-white">
        {display}
        {suffix}
      </span>
      <span className="text-[13px] text-white/60">{label}</span>
    </div>
  );
}

function LineChart({ active }: { active: boolean }) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const { years, values } = dashboard.chart;

  const w = 480;
  const h = 200;
  const max = Math.max(...values);
  const stepX = w / (values.length - 1);
  const points = values.map((v, i) => [i * stepX, h - (v / max) * (h - 20) - 10]);
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
  const areaPath = `${path} L ${w} ${h} L 0 ${h} Z`;

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const length = el.getTotalLength();
    if (reduced) {
      el.style.strokeDasharray = 'none';
      return;
    }
    el.style.strokeDasharray = `${length}`;
    if (!active) {
      el.style.strokeDashoffset = `${length}`;
      return;
    }
    el.style.strokeDashoffset = `${length}`;
    const tween = gsap.to(el, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.out' });
    return () => { tween.kill(); };
  }, [active]);

  return (
    <div className="glass-card col-span-1 p-7 md:col-span-2">
      <h3 className="mb-4 text-[15px] font-medium text-white/80">{dashboard.chart.title}</h3>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-label={`Line chart of projects per year, from ${values[0]} in ${years[0]} to ${values[values.length - 1]} in ${years[years.length - 1]}`}
        className="w-full overflow-visible"
      >
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0071e3" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0071e3" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#areaFill)" stroke="none" />
        <path ref={pathRef} d={path} fill="none" stroke="#0071e3" strokeWidth={2.5} strokeLinecap="round" />
        {points.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={3} fill="#fff" />
        ))}
      </svg>
      <div className="mt-2 flex justify-between text-[11px] text-white/40">
        {years.map((y) => (
          <span key={y}>{y}</span>
        ))}
      </div>
    </div>
  );
}

function RadialRings({ active }: { active: boolean }) {
  return (
    <div className="glass-card flex flex-wrap items-center justify-around gap-6 p-7">
      {dashboard.rings.map((r) => (
        <Ring key={r.label} label={r.label} value={r.value} animate={active} />
      ))}
    </div>
  );
}

function Ring({ label, value, animate }: { label: string; value: number; animate: boolean }) {
  const circleRef = useRef<SVGCircleElement | null>(null);
  const radius = 34;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = circumference - (value / 100) * circumference;
    if (reduced) {
      el.style.strokeDashoffset = `${target}`;
      return;
    }
    if (!animate) {
      el.style.strokeDashoffset = `${circumference}`;
      return;
    }
    const tween = gsap.fromTo(
      el,
      { strokeDashoffset: circumference },
      { strokeDashoffset: target, duration: 1.4, ease: 'power2.out' }
    );
    return () => { tween.kill(); };
  }, [animate, circumference, value]);

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={88} height={88} viewBox="0 0 88 88" role="img" aria-label={`${label}: ${value}%`}>
        <circle cx="44" cy="44" r={radius} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={6} />
        <circle
          ref={circleRef}
          cx="44"
          cy="44"
          r={radius}
          fill="none"
          stroke="#0071e3"
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          transform="rotate(-90 44 44)"
        />
        <text x="44" y="49" textAnchor="middle" fontSize="16" fill="#fff" fontWeight={600}>
          {value}%
        </text>
      </svg>
      <span className="text-[12px] text-white/60">{label}</span>
    </div>
  );
}

function ProjectTable() {
  return (
    <div className="glass-card col-span-1 overflow-x-auto p-7 md:col-span-3">
      <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
        <thead>
          <tr className="border-b border-white/10 text-white/50">
            {dashboard.table.columns.map((c) => (
              <th key={c} className="pb-3 pr-4 font-medium">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {dashboard.table.rows.map((row, i) => (
            <tr key={i} className="border-b border-white/5 text-white/80 transition-colors hover:bg-white/5">
              {row.map((cell, j) => (
                <td key={j} className="py-3 pr-4">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Dashboard() {
  const headingRef = useReveal<HTMLDivElement>();
  const staggerRef = useStaggerReveal<HTMLDivElement>(80);
  // One shared trigger drives every count-up / chart-draw / ring animation
  // in this grid, instead of each having its own observer (see useReveal.ts
  // for why: several independent observers watching nearby elements proved
  // unreliable on repeated re-entry; one shared source of truth is not).
  const { ref: activeRef, active } = useActiveInView<HTMLDivElement>();

  const setGridRef = (el: HTMLDivElement | null) => {
    staggerRef.current = el;
    activeRef.current = el;
  };

  return (
    <section
      id="dashboard"
      className="w-full bg-black px-5 py-[var(--space-section-mobile)] md:py-[var(--space-section-desktop)]"
    >
      <div className="mx-auto max-w-grid">
        <div ref={headingRef} className="reveal mb-14 flex flex-col items-center gap-3 text-center">
          <p className="eyebrow text-white/50">Dashboard</p>
          <h2 className="max-w-text text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-tight2 text-white">
            {dashboard.heading}
          </h2>
        </div>

        <div ref={setGridRef} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dashboard.stats.map((s) => (
            <div key={s.label} className="reveal">
              <StatCard label={s.label} value={s.value} suffix={s.suffix} active={active} />
            </div>
          ))}
          <div className="reveal sm:col-span-2 lg:col-span-2">
            <LineChart active={active} />
          </div>
          <div className="reveal sm:col-span-2 lg:col-span-2">
            <RadialRings active={active} />
          </div>
          <div className="reveal sm:col-span-2 lg:col-span-4">
            <ProjectTable />
          </div>
        </div>
      </div>
    </section>
  );
}
