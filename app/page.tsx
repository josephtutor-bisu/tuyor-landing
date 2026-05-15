"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const highlights = [
  {
    title: "Student tracking",
    description: "Monitor requirements, deployment status, and internship milestones in one organized dashboard.",
  },
  {
    title: "Coordinator control",
    description: "Review submissions, validate records, and keep every internship requirement aligned with BISU standards.",
  },
  {
    title: "Adviser visibility",
    description: "Support students with timely feedback, progress snapshots, and clear reporting across the semester.",
  },
];

const processSteps = [
  "Apply and submit internship documents",
  "Track approvals and deployment updates",
  "Review logs, evaluations, and final clearance",
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4f7fb] text-slate-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,116,144,0.18),_transparent_28%),radial-gradient(circle_at_85%_12%,_rgba(21,128,61,0.12),_transparent_24%),linear-gradient(180deg,_rgba(255,255,255,0.92),_rgba(244,247,251,1))]" />
      <div className="absolute -top-28 left-[-5rem] h-80 w-80 rounded-full bg-cyan-300/30 blur-3xl" />
      <div className="absolute right-[-6rem] top-24 h-96 w-96 rounded-full bg-emerald-300/25 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-6 lg:px-10">
        <header className="flex flex-col gap-4 rounded-[2rem] border border-white/70 bg-white/70 px-5 py-4 shadow-[0_20px_70px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-700">BISU Internship Hub</p>
            <h1 className="mt-1 text-lg font-semibold text-slate-900">Integrated Internship Management System</h1>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-medium text-slate-700">
            <span className="rounded-full bg-slate-100 px-4 py-2">Student workflows</span>
            <span className="rounded-full bg-slate-100 px-4 py-2">Coordinator review</span>
            <span className="rounded-full bg-slate-100 px-4 py-2">Adviser monitoring</span>
          </div>
        </header>

        <main className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:py-14">
          <motion.section
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Smarter internship coordination for BISU
            </div>

            <h2 className="mt-6 text-5xl font-black tracking-tight text-slate-950 sm:text-6xl xl:text-7xl">
              Manage internships with clarity, speed, and confidence.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              The BISU Integrated Internship Management System centralizes application documents,
              approvals, deployment updates, evaluations, and clearance tracking in one modern platform.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/signup">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-8 py-4 text-base font-semibold text-white shadow-[0_18px_45px_rgba(15,23,42,0.24)] transition"
                >
                  Create an account
                </motion.div>
              </Link>
              <Link href="/login">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-4 text-base font-semibold text-slate-900 shadow-sm transition hover:border-slate-400"
                >
                  Sign in to dashboard
                </motion.div>
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {highlights.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 * (index + 1), duration: 0.55 }}
                  className="rounded-[1.5rem] border border-white/70 bg-white/80 p-5 shadow-[0_16px_50px_rgba(15,23,42,0.08)] backdrop-blur"
                >
                  <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </motion.article>
              ))}
            </div>
          </motion.section>

          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.12 }}
            className="relative"
          >
            <div className="absolute -left-5 top-8 h-24 w-24 rounded-3xl border border-cyan-200 bg-cyan-50/80 blur-0" />
            <div className="absolute -right-3 bottom-10 h-16 w-16 rounded-2xl border border-emerald-200 bg-emerald-50/90" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-slate-950 text-white shadow-[0_30px_90px_rgba(15,23,42,0.28)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.18),_transparent_30%),radial-gradient(circle_at_20%_20%,_rgba(52,211,153,0.16),_transparent_24%)]" />
              <div className="relative p-7 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200">Live overview</p>
                    <h3 className="mt-2 text-2xl font-bold">Internship operations snapshot</h3>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-cyan-100">
                    Active term
                  </span>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.5rem] bg-white/10 p-5 backdrop-blur">
                    <p className="text-sm text-slate-300">Pending approvals</p>
                    <p className="mt-3 text-4xl font-black">24</p>
                    <p className="mt-2 text-sm text-slate-300">Documents queued for adviser review</p>
                  </div>
                  <div className="rounded-[1.5rem] bg-white/10 p-5 backdrop-blur">
                    <p className="text-sm text-slate-300">Deployments tracked</p>
                    <p className="mt-3 text-4xl font-black">128</p>
                    <p className="mt-2 text-sm text-slate-300">Students monitored across partner sites</p>
                  </div>
                </div>

                <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/8 p-5 backdrop-blur">
                  <p className="text-sm font-semibold text-cyan-100">Workflow path</p>
                  <div className="mt-4 space-y-4">
                    {processSteps.map((step, index) => (
                      <div key={step} className="flex items-start gap-4">
                        <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/15 text-sm font-bold text-cyan-100">
                          {index + 1}
                        </div>
                        <p className="flex-1 text-sm leading-6 text-slate-200">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </main>
      </div>
    </div>
  );
}