// src/app/page.tsx
import Link from "next/link";

export const metadata = {
  title: "Funngro Smart Site Demo - Teens & Companies",
  description:
    "Demo website for Funngro showing smart solutions for companies and earning journey for Teenlancers.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
      <div className="max-w-xl text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold">
          Funngro Smart Website Demo
        </h1>
        <p className="mt-4 text-slate-300 text-sm md:text-base">
          Explore how Smart Companies work with Smart Teenagers and how Teens
          can earn their first income.
        </p>
        <div className="mt-6 flex flex-col md:flex-row gap-4 justify-center">
          <Link
            href="/company"
            className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-sm font-semibold"
          >
            For Companies
          </Link>
          <Link
            href="/teen"
            className="px-6 py-3 rounded-full border border-sky-400 text-sm font-semibold hover:bg-sky-500/10"
          >
            For Teenlancers
          </Link>
        </div>
      </div>
    </main>
  );
}
