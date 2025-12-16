// src/app/company/page.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Funngro Smart Companies - Smart Talent for Smart Companies",
  description:
    "Hire talented Teenlancers for social media marketing, website design, research, content writing and more. Cost effective, innovative and fast delivery.",
};

export default function CompanyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero Section */}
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
              Funngro
            </span>
          </div>

          <p className="text-sm uppercase tracking-widest text-emerald-400">
            Smart Talent for Smart Companies
          </p>
          <h1 className="mt-3 text-3xl md:text-5xl font-bold leading-tight">
            Talented Teenagers for your company
          </h1>
          <p className="mt-4 text-slate-300">
            Cost effective, timely delivery, innovative ideas – work with
            50,00,000+ Teenlancers across 12 categories and 1000+ live projects.
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href="#project-ideas"
              className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-sm font-semibold"
            >
              Explore Project Ideas
            </a>
            <Link
              href="/teen"
              className="px-6 py-3 rounded-full border border-emerald-400 text-sm font-semibold hover:bg-emerald-500/10"
            >
              View Teenlancer Journey
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4 text-sm text-slate-300">
            <div>
              <p className="text-2xl font-bold text-emerald-400">4,000+</p>
              <p>Companies</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-400">12</p>
              <p>Categories</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-400">50,00,000+</p>
              <p>Teenlancers</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4">
            Why work with Teenlancers?
          </h2>
          <ul className="space-y-3 text-sm text-slate-300">
            <li>✔ Innovation: Fresh ideas, new age perspective.</li>
            <li>✔ Cost effective: Save up to 50% project cost.</li>
            <li>✔ Digital native: Teens understand your customers better.</li>
            <li>
              ✔ Impact: Help the next generation while growing your business.
            </li>
          </ul>
        </div>
      </section>

      {/* Project Ideas */}
      <section
        id="project-ideas"
        className="max-w-6xl mx-auto px-4 py-12 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              Project ideas for your brand
            </h2>
            <p className="mt-2 text-slate-300 text-sm md:text-base">
              Get your logos, websites, social media and content done by
              talented Teenlancers.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Build your brand",
              price: "₹2000",
              desc: "Logos, brochures, brand kit and social media creatives.",
            },
            {
              title: "Customize your website",
              price: "₹5000 – ₹15000",
              desc: "Modern responsive website to increase your business growth.",
            },
            {
              title: "Reach more customers",
              price: "₹5000",
              desc: "End‑to‑end social media management by Teenlancers.",
            },
            {
              title: "Share your message",
              price: "₹1500",
              desc: "Voice over in multiple languages for ads and reels.",
            },
            {
              title: "Boost your growth",
              price: "₹5000 – ₹10000",
              desc: "Toffee style micro‑projects to boost Insta/YouTube reach.",
            },
            {
              title: "Engage your audience",
              price: "₹2500",
              desc: "Explainer videos to convert visitors into customers.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className="mt-1 text-emerald-400 text-sm font-medium">
                  {card.price}
                </p>
                <p className="mt-2 text-slate-300 text-sm">{card.desc}</p>
              </div>
              <button className="mt-4 px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-xs font-semibold self-start">
                Start Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold">
          Talent for all your needs
        </h2>
        <p className="mt-2 text-slate-300 text-sm md:text-base">
          12+ categories – from research & survey to content writing, graphics,
          testing and app development.
        </p>

        <div className="mt-6 grid md:grid-cols-3 gap-4 text-sm">
          {[
            "Research & Survey",
            "Data Entry",
            "Voice Over",
            "Content Writing",
            "Graphics Design",
            "Testing",
            "Social media marketing",
            "Video Creation",
            "Website Design",
            "Influencer Marketing",
            "Mobile App Development",
            "Campus Ambassador",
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

      {/* CTA */}
      <section className="bg-gradient-to-r from-emerald-500 to-sky-500 text-slate-950">
        <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              Start working with Teenlancers in 5 simple steps
            </h2>
            <p className="mt-2 text-sm md:text-base">
              Register, add project, get applications, select Teens and get your
              project delivered on time.
            </p>
          </div>
          <a
            href="#"
            className="px-6 py-3 rounded-full bg-slate-950 text-white text-sm font-semibold hover:bg-slate-900"
          >
            Register your company
          </a>
        </div>
      </section>
    </main>
  );
}
