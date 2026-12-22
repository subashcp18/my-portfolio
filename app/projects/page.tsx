import Link from "next/link";
import { ArrowLeft, Code2 } from "lucide-react";

export const metadata = {
  title: "Projects — Subash",
  description: "Projects and open-source work are currently in development.",
};

export default function ProjectsPage() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#f4f3f0] px-6 pb-12 pt-40 text-[#111111] lg:py-0">
      <div className="absolute left-6 top-28 md:left-12 lg:top-12">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-neutral-300 bg-white/50 px-4 py-2 text-sm font-medium text-neutral-600 transition-colors hover:border-black hover:text-black lg:min-h-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-black/10 bg-white/60">
          <Code2 className="h-7 w-7 text-neutral-700" strokeWidth={1.5} />
        </div>

        <span className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">
          <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
          Currently in Development
        </span>

        <h1 className="text-5xl font-black uppercase tracking-tight sm:text-6xl md:text-8xl">
          Coming
          <br />
          <span className="text-neutral-400">Soon.</span>
        </h1>

        <p className="mt-6 max-w-md text-sm leading-relaxed text-neutral-500 sm:text-base">
          Something exciting is being built behind the scenes.
          My projects and open-source work will be available here soon.
        </p>

        <span className="mt-12 font-mono text-xs uppercase tracking-[0.3em] text-neutral-400">
          / MORE THINGS IN THE WORKS
        </span>
      </div>

      <div className="mt-10 w-full text-center lg:absolute lg:bottom-8 lg:left-0 lg:mt-0">
        <span className="font-mono text-xs tracking-widest text-neutral-400">
          © {new Date().getFullYear()} SUBASH
        </span>
      </div>
    </main>
  );
}
