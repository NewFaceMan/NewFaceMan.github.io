import { career } from "@/data/career";
import { ScrollReveal } from "./motion/MotionWrappers";

export default function CyberCareer() {
  return (
    <section id="career" tabIndex={-1} aria-labelledby="career-title" className="pt-12 scroll-mt-16">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <p className="font-sans text-xs text-accent tracking-wider mb-2">
            01
          </p>
          <h2 id="career-title" className="text-3xl font-bold text-heading mb-8">
            Career
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <div className="relative pl-8 sm:pl-10">
            <span
              aria-hidden="true"
              className="absolute left-0 top-[6px] w-4 h-4 rounded-full border-2 border-white shadow-sm bg-accent ring-4 ring-accent-dim"
            />
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between bg-surface rounded-xl border border-border p-5 shadow-sm">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                <h3 className="text-lg font-bold text-heading">{career.company}</h3>
                <p className="text-sm font-medium text-body">{career.team}</p>
              </div>
              <p className="text-sm font-medium text-accent tabular-nums whitespace-nowrap">
                {career.period}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
