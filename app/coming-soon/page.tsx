
"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";

export default function ComingSoonPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-6 text-white">
      <div className="max-w-xl text-center">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-500/10">
          <Clock size={40} className="text-blue-400" />
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[4px] text-blue-400">
          Something exciting is coming
        </p>

        <h1 className="mb-5 text-4xl font-bold md:text-6xl">
          Coming Soon!
        </h1>

        <p className="mb-8 text-lg leading-8 text-slate-400">
          We're working hard to bring you something amazing.
          This page will be available soon. Stay tuned!
        </p>

        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
        >
          <ArrowLeft size={18} />
          Go Back
        </button>

      </div>
    </main>
  );
}
