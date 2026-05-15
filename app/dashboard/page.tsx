"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";

type RangeKey = "week" | "month" | "term";

const rangeData: Record<RangeKey, { label: string; value: number; points: number[]; bars: number[] }> = {
  week: {
    label: "This week",
    value: 82,
    points: [24, 28, 27, 35, 44, 58, 62, 59, 68, 72, 81, 82],
    bars: [40, 58, 64, 72, 84, 91, 88],
  },
  month: {
    label: "This month",
    value: 74,
    points: [18, 24, 31, 38, 43, 49, 52, 56, 60, 64, 69, 74],
    bars: [52, 61, 57, 69, 74, 82, 88],
  },
  term: {
    label: "Current term",
    value: 91,
    points: [36, 41, 46, 51, 56, 60, 66, 72, 77, 83, 88, 91],
    bars: [68, 72, 76, 81, 85, 89, 94],
  },
};

const quickStats = [
  { label: "Active interns", value: "248", change: "+18 this week" },
  { label: "Pending approvals", value: "24", change: "8 urgent" },
  { label: "Partner companies", value: "37", change: "+5 new" },
  { label: "Completion rate", value: "91%", change: "Above target" },
];

const pipeline = [
  { title: "Submitted applications", count: "56", status: "Review in progress" },
  { title: "Deployed students", count: "182", status: "On-site monitoring" },
  { title: "Final clearance", count: "14", status: "For adviser signature" },
];

const activity = [
  "5 new internship logs were submitted this morning.",
  "Coordinator approved 12 deployment requests.",
  "Three students completed midterm evaluations.",
  "Two partner companies uploaded attendance feedback.",
];

function buildPolyline(points: number[]) {
  const width = 100;
  const height = 100;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const normalized = points.map((point, index) => {
    const x = (index / Math.max(points.length - 1, 1)) * width;
    const range = max - min || 1;
    const y = height - ((point - min) / range) * 78 - 10;
    return `${x},${y}`;
  });

  return normalized.join(" ");
}

function buildBars(values: number[]) {
  const max = Math.max(...values);
  return values.map((value) => `${Math.max((value / max) * 100, 18)}%`);
}

export default function DashboardPage() {
  const [range, setRange] = useState<RangeKey>("week");
  const selected = rangeData[range];
  const polyline = useMemo(() => buildPolyline(selected.points), [selected.points]);
  const bars = useMemo(() => buildBars(selected.bars), [selected.bars]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4f7fb] text-slate-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,116,144,0.16),_transparent_28%),radial-gradient(circle_at_85%_10%,_rgba(16,185,129,0.12),_transparent_22%),linear-gradient(180deg,_rgba(255,255,255,0.92),_rgba(244,247,251,1))]" />
      <div className="absolute -left-24 top-28 h-72 w-72 rounded-full bg-cyan-300/25 blur-3xl" />
      <div className="absolute right-[-5rem] top-8 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1600px] flex-col gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[2rem] border border-white/70 bg-white/75 px-5 py-4 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl"
        >
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-700">BISU Integrated Internship Management System</p>
              <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Dashboard overview</h1>
              <p className="mt-2 text-sm text-slate-600">Track internship progress, approvals, deployment health, and adviser actions in one place.</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
                AY 2025-2026, 2nd Semester
              </div>
              <Link href="/" className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:scale-[1.02]">
                Back to landing
              </Link>
            </div>
          </div>
        </motion.header>

        <main className="grid gap-6 xl:grid-cols-[1.55fr_0.95fr]">
          <section className="grid gap-6">
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-700">Performance analytics</p>
                  <h2 className="mt-2 text-2xl font-black text-slate-950">Internship activity trend</h2>
                </div>
                <div className="flex rounded-full bg-slate-100 p-1 text-sm font-semibold text-slate-600">
                  {(["week", "month", "term"] as RangeKey[]).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setRange(item)}
                      className={`rounded-full px-4 py-2 transition ${range === item ? "bg-slate-950 text-white shadow-md" : "hover:bg-white"}`}
                    >
                      {item === "week" ? "Week" : item === "month" ? "Month" : "Term"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-[1.7rem] border border-slate-200 bg-slate-950 p-5 text-white shadow-[0_20px_60px_rgba(15,23,42,0.2)]">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-300">{selected.label}</p>
                      <p className="mt-1 text-3xl font-black">{selected.value}%</p>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-cyan-100">
                      Trend score
                    </div>
                  </div>

                  <div className="mt-5 h-[320px] rounded-[1.5rem] bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_28%),radial-gradient(circle_at_70%_20%,_rgba(16,185,129,0.12),_transparent_25%)] p-4">
                    <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
                      <defs>
                        <linearGradient id="lineGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                          <stop offset="0%" stopColor="#22d3ee" />
                          <stop offset="100%" stopColor="#34d399" />
                        </linearGradient>
                        <linearGradient id="fillGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                          <stop offset="0%" stopColor="rgba(34, 211, 238, 0.35)" />
                          <stop offset="100%" stopColor="rgba(34, 211, 238, 0.02)" />
                        </linearGradient>
                      </defs>
                      <path d={`M 0 100 ${polyline} 100 100`} fill="url(#fillGradient)" opacity="0.95" />
                      <polyline
                        points={polyline}
                        fill="none"
                        stroke="url(#lineGradient)"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {selected.points.map((point, index) => {
                        const x = (index / Math.max(selected.points.length - 1, 1)) * 100;
                        const max = Math.max(...selected.points);
                        const min = Math.min(...selected.points);
                        const rangeValue = max - min || 1;
                        const y = 100 - ((point - min) / rangeValue) * 78 - 10;
                        return <circle key={`${point}-${index}`} cx={x} cy={y} r="1.5" fill="#e2f8ff" />;
                      })}
                    </svg>
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="rounded-[1.7rem] border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm font-semibold text-slate-500">Engagement breakdown</p>
                    <div className="mt-5 space-y-4">
                      {bars.map((bar, index) => (
                        <div key={index}>
                          <div className="mb-2 flex items-center justify-between text-sm">
                            <span className="font-medium text-slate-700">Metric {index + 1}</span>
                            <span className="text-slate-500">{bar}</span>
                          </div>
                          <div className="h-3 rounded-full bg-slate-100">
                            <div
                              className="h-3 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-500"
                              style={{ width: bar }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[1.7rem] border border-cyan-100 bg-cyan-50 p-5 shadow-sm">
                    <p className="text-sm font-semibold text-cyan-900">Current action</p>
                    <p className="mt-2 text-lg font-bold text-slate-950">24 documents need adviser review</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Prioritize the oldest submissions first to keep student deployment and compliance on schedule.
                    </p>
                    <div className="mt-4 flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm">
                      <span>Average response time</span>
                      <span className="font-semibold text-emerald-600">1.8 days</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {quickStats.map((item, index) => (
                <motion.article
                  key={item.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * index }}
                  className="rounded-[1.7rem] border border-white/70 bg-white/80 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl"
                >
                  <p className="text-sm font-medium text-slate-500">{item.label}</p>
                  <p className="mt-3 text-3xl font-black text-slate-950">{item.value}</p>
                  <p className="mt-2 text-sm text-slate-600">{item.change}</p>
                </motion.article>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {pipeline.map((item) => (
                <article key={item.title} className="rounded-[1.7rem] border border-white/70 bg-white/80 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl">
                  <p className="text-sm font-medium text-slate-500">{item.title}</p>
                  <p className="mt-3 text-4xl font-black text-slate-950">{item.count}</p>
                  <p className="mt-2 text-sm text-slate-600">{item.status}</p>
                </article>
              ))}
            </div>
          </section>

          <aside className="grid gap-6">
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[2rem] border border-white/70 bg-slate-950 p-6 text-white shadow-[0_20px_70px_rgba(15,23,42,0.22)]"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200">Operational snapshot</p>
              <h2 className="mt-3 text-2xl font-black">Student deployment health</h2>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-[1.5rem] bg-white/10 p-4">
                  <p className="text-sm text-slate-300">On-site active</p>
                  <p className="mt-2 text-3xl font-black">182</p>
                </div>
                <div className="rounded-[1.5rem] bg-white/10 p-4">
                  <p className="text-sm text-slate-300">For deployment</p>
                  <p className="mt-2 text-3xl font-black">28</p>
                </div>
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/8 p-4">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Completion</span>
                  <span>91%</span>
                </div>
                <div className="mt-3 h-3 rounded-full bg-white/10">
                  <div className="h-3 w-[91%] rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
                </div>
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-700">Recent activity</p>
                  <h2 className="mt-2 text-2xl font-black text-slate-950">Latest updates</h2>
                </div>
                <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">Live</span>
              </div>

              <div className="mt-5 space-y-4">
                {activity.map((entry, index) => (
                  <div key={entry} className="flex gap-4 rounded-[1.4rem] border border-slate-100 bg-slate-50 p-4">
                    <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white">
                      {index + 1}
                    </div>
                    <p className="text-sm leading-6 text-slate-700">{entry}</p>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[2rem] border border-cyan-100 bg-white/85 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-700">Adviser focus</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950">Priority tasks</h2>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-700">
                <li className="rounded-2xl bg-slate-50 px-4 py-3">Approve pending internship contracts for batch 2026.</li>
                <li className="rounded-2xl bg-slate-50 px-4 py-3">Review weekly logs from partner placements.</li>
                <li className="rounded-2xl bg-slate-50 px-4 py-3">Close out midterm evaluations for deployed students.</li>
              </ul>
            </motion.section>
          </aside>
        </main>
      </div>
    </div>
  );
}