import { ArrowUpRight } from 'lucide-react';

export function SideProjects() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-16 sm:pb-24">
      <h2 className="mb-5 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
        Side Projects
      </h2>

      <article className="flex flex-col gap-5 rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:border-neutral-400 hover:shadow-md sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0">
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-900">
            CloudCostSol
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-neutral-600">
            Free AI &amp; Cloud API cost calculator hub for comparing LLM token,
            RAG, and cloud egress pricing.
          </p>
        </div>

        <a
          href="https://cloudcostsol.tech"
          target="_blank"
          rel="noopener"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-800 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b66ff] focus-visible:ring-offset-2 sm:self-center"
        >
          Visit site <ArrowUpRight className="h-4 w-4" />
        </a>
      </article>
    </section>
  );
}
