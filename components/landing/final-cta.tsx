import { GradientButton } from "@/components/gradient-button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionWrapper } from "@/components/section-wrapper";

export function FinalCta() {
  return (
    <SectionWrapper>
      <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0B0F1A]/75 p-8 text-center md:p-14">
        <div className="pointer-events-none absolute inset-0 opacity-90 [background:var(--cta-glow)]" />
        <ScrollReveal className="relative">
          <h2 className="text-3xl font-semibold text-white md:text-5xl">Make This Year Count.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 md:text-lg">
            Start tracking your remaining days and create a more intentional rhythm for the months ahead.
          </p>
          <GradientButton className="relative mt-8 h-12 min-w-56">Start now - it&apos;s free</GradientButton>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
