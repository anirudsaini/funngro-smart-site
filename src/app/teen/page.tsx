// src/app/teen/page.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Funngro Teenlancer - Earn your first income",
  description:
    "Real companies, real projects, real earnings. Start earning in your teens with Funngro Teenlancer across 12+ project categories.",
};

export default function TeenPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-2 mb-4">
            <Image
              src="/funngro-logo.png"
              alt="Funngro Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="text-lg font-semibold tracking-tight">
              Funngro Teenlancer
            </span>
          </div>

          <p className="text-sm uppercase tracking-widest text-sky-400">
            TEENLANCERS
          </p>
          <h1 className="mt-3 text-3xl md:text-5xl font-bold leading-tight">
            Earn your first income in your Teens
          </h1>
          <p className="mt-4 text-slate-300">
            Real companies, real projects, real earnings and real money. Smart
            opportunities for the smart generation.
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href="#earning-steps"
              className="px-6 py-3 rounded-full bg-sky-500 hover:bg-sky-400 text-sm font-semibold"
            >
              How to start earning
            </a>
            <Link
              href="/company"
              className="px-6 py-3 rounded-full border border-sky-400 text-sm font-semibold hover:bg-sky-500/10"
            >
              View company projects
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4 text-sm text-slate-300">
            <div>
              <p className="text-2xl font-bold text-sky-400">4,000+</p>
              <p>Companies</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-sky-400">12</p>
              <p>Categories</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-sky-400">50,00,000+</p>
              <p>Teenlancers</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-3">
            Why work in your Teens?
          </h2>
          <ul className="space-y-3 text-sm text-slate-300">
            <li>✔ First income – earn with real companies.</li>
            <li>✔ Passion – turn your skills into profession.</li>
            <li>✔ Learning – real‑world experience & certificates.</li>
            <li>✔ Independence – BE INDEPENDENT BEFORE 18!</li>
          </ul>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold">Project Categories</h2>
        <p className="mt-2 text-slate-300 text-sm md:text-base">
          Hundreds of live projects in each category inside the Funngro App.
          Choose what matches your skills and interests.
        </p>

        <div className="mt-6 grid md:grid-cols-3 gap-4 text-sm">
          {[
            "Social media marketing",
            "Video Creation",
            "Website Design",
            "Influencer Marketing",
            "Mobile App Development",
            "Campus Ambassador",
            "Research & Survey",
            "Data Entry",
            "Voice Over",
            "Content Writing",
            "Graphics Design",
            "Testing",
          ].map((cat) => (
            <div
              key={cat}
              className="bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3"
            >
              {cat}
            </div>
          ))}
        </div>
      </section>

      {/* Earning steps */}
      <section
        id="earning-steps"
        className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8"
      >
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">
            Earning with Funngro
          </h2>
          <p className="mt-2 text-slate-300 text-sm md:text-base">
            Simple steps to earn income by working with real companies on
            project basis.
          </p>
          <ol className="mt-4 space-y-3 text-sm text-slate-300 list-decimal list-inside">
            <li>Login/Register on the Funngro app and select your interests.</li>
            <li>Complete your profile with skills, experience and past work.</li>
            <li>Finish your first simple project to show your skills.</li>
            <li>Apply to more company projects inside the app.</li>
            <li>Complete projects, earn money and get certificates.</li>
          </ol>
        </div>
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-3">
            Happy Funngro Teen Members
          </h3>
          <p className="text-sm text-slate-300">
            “Funngro is a powerful platform for teenagers to earn by applying
            their skills and new ideas. Learning & earning together builds
            confidence and independence.”
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-sky-500 to-emerald-500 text-slate-950">
        <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              Start your Teenlancer journey today
            </h2>
            <p className="mt-2 text-sm md:text-base">
              Download the Funngro app, pick your favourite category and apply
              to your first project.
            </p>
          </div>
          <a
            href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
            target="_blank"
            className="px-6 py-3 rounded-full bg-slate-950 text-white text-sm font-semibold hover:bg-slate-900"
          >
            Download Funngro App
          </a>
        </div>
      </section>
    </main>
  );
}
