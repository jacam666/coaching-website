"use client";
import Image from "next/image";
import Link from "next/link";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { useState } from "react";
import { useRef } from "react";

export default function Home() {
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    formData.append("access_key", "2dcede50-807f-4105-b537-2481a15ebeec");

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();

    setIsSending(false);
    if (data.success) {
      setSent(true);
      form.reset();
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setSent(false);
      }, 2000);
    } else {
      console.log("Error", data);
    }
  };


  return (
    <main className="app-shell items-center justify-center px-4 overflow-hidden bg-[#f4faf6] text-slate-800">
      <Navbar />

      <section className="relative z-10 py-10 px-4 md:px-10 flex flex-col items-center justify-center gap-7 w-full max-w-5xl mx-auto mt-4 rounded-[2rem] border border-emerald-200 bg-white/90 shadow-[0_18px_48px_-24px_rgba(16,185,129,0.28)] backdrop-blur-sm">
        <div className="pointer-events-none absolute -left-16 top-12 h-40 w-40 rounded-full bg-emerald-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 bottom-6 h-36 w-36 rounded-full bg-cyan-200/50 blur-3xl" />

        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Online coaching • nutrition • accountability
        </div>

        <div className="grid w-full items-center gap-8 md:grid-cols-[1.1fr_0.9fr] animate-[fadeIn_500ms_ease-out]">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <h1 className="text-4xl md:text-6xl text-slate-900 leading-tight max-w-xl">
              Build a stronger body with coaching that fits real life.
            </h1>
            <p className="text-xl md:text-2xl text-emerald-700 mt-4 max-w-xl">
              1-to-1 Online Coaching for Personal Training & Diet Plans
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-[2rem] bg-emerald-200/40 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-emerald-200 bg-white p-2 shadow-[0_30px_70px_-30px_rgba(16,185,129,0.45)]">
            <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-white/10 to-white/20" />
              <img
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury gym workout scene"
              className="relative h-[420px] w-full rounded-[1.4rem] object-cover brightness-90 contrast-110 saturate-90"
              />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-slate-200/80 bg-white/75 p-3 shadow-[0_10px_25px_-18px_rgba(15,23,42,0.8)] backdrop-blur-sm">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-emerald-700">Luxury fitness</p>
              <p className="mt-1 text-base font-semibold text-slate-900">Train smarter, not harder.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-slate-700">
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5">1:1 support</span>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5">Tailored plans</span>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5">Progress tracking</span>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-lg font-semibold text-white shadow-[0_12px_30px_-16px_rgba(5,150,105,0.9)] transition hover:-translate-y-0.5 hover:bg-emerald-500"
          >
            Book Your Free Consultation
          </Link>

          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 px-6 py-3 text-lg font-semibold text-emerald-700 transition hover:-translate-y-0.5 hover:bg-emerald-100"
          >
            Learn more about me
          </Link>
        </div>
      </section>

      <section className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 rounded-xl gap-8 my-8 md:my-10">
        <div className="rounded-2xl border border-emerald-100 bg-white/95 p-8 flex flex-col items-center shadow-[0_14px_35px_-24px_rgba(15,118,110,0.35)]">
          <Image src="/file.svg" alt="Personal Training" width={64} height={64} className="w-16 h-16 mb-4" />
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Online Coaching</h2>
          <p className="text-slate-600 text-center text-lg">
            Customized workout plans, progress tracking, and expert guidance to help you reach your fitness goals from anywhere.
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-white/95 p-8 flex flex-col items-center shadow-[0_14px_35px_-24px_rgba(15,118,110,0.35)]">
          <Image src="/window.svg" alt="Diet Plans" width={64} height={64} className="w-16 h-16 mb-4" />
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Diet Plans</h2>
          <p className="text-slate-600 text-center text-lg">
            Personalized nutrition strategies tailored to your lifestyle, preferences, and goals for sustainable results.
          </p>
        </div>
      </section>

      <section className="relative z-10 w-full max-w-5xl my-6 md:my-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          <div className="rounded-2xl border border-emerald-100 bg-[#f5fbf7] p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-emerald-700">Step 1</p>
            <h3 className="mt-3 text-2xl font-bold text-slate-900">Assess</h3>
            <p className="mt-2 text-slate-600">We look at your goals, routine, and lifestyle so the plan fits around real life.</p>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-[#f5fbf7] p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-emerald-700">Step 2</p>
            <h3 className="mt-3 text-2xl font-bold text-slate-900">Build</h3>
            <p className="mt-2 text-slate-600">Your training and nutrition plan is created around your needs, preferences, and pace.</p>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-[#f5fbf7] p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-emerald-700">Step 3</p>
            <h3 className="mt-3 text-2xl font-bold text-slate-900">Progress</h3>
            <p className="mt-2 text-slate-600">Ongoing support and accountability keep you moving with consistency and confidence.</p>
          </div>
        </div>
      </section>

      <section className="relative z-10 max-w-2xl text-center py-8 px-6 rounded-2xl md:my-0 border border-emerald-100 bg-[#f3faf5] shadow-[0_12px_30px_-26px_rgba(22,163,74,0.32)]">
        <h3 className="text-3xl font-semibold text-slate-900 mb-2">Why Choose Us?</h3>
        <p className="text-slate-600 text-lg">
          With years of experience in fitness and nutrition coaching, I provide dedicated support and proven strategies to help you transform your health and confidence. Start your journey today!
        </p>
      </section>

      <section id="contact" className="relative z-10 w-full max-w-xl rounded-xl my-8 md:my-0 py-12">
        <h3 className="text-3xl font-bold text-slate-900 mb-4 text-center">Get in Touch</h3>
        <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-2xl border border-emerald-100 bg-white/95 p-8 shadow-[0_18px_40px_-28px_rgba(16,185,129,0.4)]">
          <input type="text" name="name" placeholder="Your Name" className="border border-emerald-200 bg-emerald-50 text-slate-800 placeholder:text-slate-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-300" required />
          <input type="email" name="email" placeholder="Your Email" className="border border-emerald-200 bg-emerald-50 text-slate-800 placeholder:text-slate-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-300" required />
          <textarea name="message" placeholder="How can I help you?" className="border border-emerald-200 bg-emerald-50 text-slate-800 placeholder:text-slate-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-300" rows={4} required />
          <button
            type="submit"
            className={`px-6 py-3 rounded-full font-semibold transition text-lg ${sent ? "bg-emerald-700 text-white" : "bg-emerald-600 text-white shadow-[0_12px_30px_-16px_rgba(5,150,105,0.9)] hover:bg-emerald-500"}`}
            disabled={isSending || sent}
          >
            {isSending ? "Sending..." : sent ? "Message sent" : "Send Message"}
          </button>
        </form>
      </section>

      <Footer />
    </main>
  );
}
