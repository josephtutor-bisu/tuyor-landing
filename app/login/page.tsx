// app/login/page.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => router.push("/dashboard"), 1200);
      } else {
        const errData = await res.json();
        setError(errData.error || "Login failed");
      }
    } catch (err) {
      setError("Failed to connect to the server.");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4f7fb] px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,116,144,0.12),_transparent_28%),radial-gradient(circle_at_90%_20%,_rgba(16,185,129,0.10),_transparent_24%),linear-gradient(180deg,_rgba(255,255,255,0.9),_rgba(244,247,251,1))]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center lg:grid-cols-[0.95fr_1.05fr]">
        <motion.aside
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden h-full rounded-[2rem] border border-white/70 bg-slate-950 p-8 text-white shadow-[0_25px_80px_rgba(15,23,42,0.28)] lg:block"
        >
          <div className="flex h-full flex-col justify-between rounded-[1.6rem] border border-white/10 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.18),_transparent_28%),radial-gradient(circle_at_30%_20%,_rgba(52,211,153,0.16),_transparent_22%)] p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200">BISU Internship Hub</p>
              <h1 className="mt-4 text-4xl font-black leading-tight">Sign in to manage internships with confidence.</h1>
              <p className="mt-5 max-w-md text-base leading-7 text-slate-300">
                Access student records, approval queues, deployment updates, and evaluation tracking from one secure dashboard.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[1.4rem] border border-white/10 bg-white/10 p-5 backdrop-blur">
                <p className="text-sm text-slate-300">Secure access</p>
                <p className="mt-2 text-xl font-bold">Students, advisers, and coordinators</p>
              </div>
              <div className="rounded-[1.4rem] border border-white/10 bg-white/10 p-5 backdrop-blur">
                <p className="text-sm text-slate-300">Reliable tracking</p>
                <p className="mt-2 text-xl font-bold">Applications, logs, and final clearance</p>
              </div>
            </div>
          </div>
        </motion.aside>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto w-full max-w-lg rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-8"
        >
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-700">Sign in</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">Welcome back to BISU IIMS</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Use your registered account to continue managing internship requirements and updates.
            </p>
          </div>

          {error && <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
          {success && <div className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">Login successful! Redirecting...</div>}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
              <input 
                {...register("email")} 
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                placeholder="name@bisu.edu.ph"
              />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
              <input 
                type="password"
                {...register("password")} 
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                placeholder="••••••••"
              />
              {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting || success}
              className="w-full rounded-full bg-slate-950 py-3.5 font-semibold text-white shadow-[0_16px_40px_rgba(15,23,42,0.24)] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Logging in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Need an account? <Link href="/signup" className="font-semibold text-cyan-700 hover:text-cyan-800">Create one here</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}