// app/signup/page.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

// Zod schema for form validation
const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormValues) => {
    setError("");
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        router.push("/login"); // Redirect to login on success
      } else {
        const errData = await res.json();
        setError(errData.error || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to connect to the server.");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4f7fb] px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,116,144,0.12),_transparent_28%),radial-gradient(circle_at_85%_15%,_rgba(59,130,246,0.10),_transparent_24%),linear-gradient(180deg,_rgba(255,255,255,0.92),_rgba(244,247,251,1))]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto w-full max-w-lg rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-8 lg:order-1"
        >
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-700">Create account</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">Join BISU IIMS</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Register to submit internship requirements, track approvals, and stay connected with your adviser.
            </p>
          </div>

          {error && <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Full Name</label>
              <input 
                {...register("name")} 
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                placeholder="Juan Dela Cruz"
              />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
            </div>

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
              disabled={isSubmitting}
              className="w-full rounded-full bg-slate-950 py-3.5 font-semibold text-white shadow-[0_16px_40px_rgba(15,23,42,0.24)] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Creating..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already registered? <Link href="/login" className="font-semibold text-cyan-700 hover:text-cyan-800">Sign in instead</Link>
          </p>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden h-full rounded-[2rem] border border-white/70 bg-slate-950 p-8 text-white shadow-[0_25px_80px_rgba(15,23,42,0.28)] lg:block"
        >
          <div className="flex h-full flex-col justify-between rounded-[1.6rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_28%),radial-gradient(circle_at_70%_25%,_rgba(59,130,246,0.16),_transparent_24%)] p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200">Join the system</p>
              <h1 className="mt-4 text-4xl font-black leading-tight">A cleaner way to handle internship requirements.</h1>
              <p className="mt-5 max-w-md text-base leading-7 text-slate-300">
                Build your profile once, then keep every internship document, approval, and progress update in one organized place.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[1.4rem] border border-white/10 bg-white/10 p-5 backdrop-blur">
                <p className="text-sm text-slate-300">Student ready</p>
                <p className="mt-2 text-xl font-bold">Quick onboarding for new interns</p>
              </div>
              <div className="rounded-[1.4rem] border border-white/10 bg-white/10 p-5 backdrop-blur">
                <p className="text-sm text-slate-300">Department aligned</p>
                <p className="mt-2 text-xl font-bold">Structured records for faculty tracking</p>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}