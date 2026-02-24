import { CalendarClock, Sparkles, Timer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CircularProgress } from "@/components/circular-progress";
import { GradientButton } from "@/components/gradient-button";
import { GlassCard } from "@/components/glass-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionWrapper } from "@/components/section-wrapper";

export function Hero() {
  const daysPassed = 285;
  const daysLeft = 80;
  const percentDone = 78;

  return (
    <SectionWrapper contentClassName="pt-8 md:pt-12">
      <div className="relative overflow-hidden rounded-[28px] border border-white/8 bg-[#0B0F1A]/70 p-6 md:p-10">
        <div className="pointer-events-none absolute inset-0 opacity-90 [background:var(--hero-glow)]" />

        <div className="relative mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <Badge className="mb-5 rounded-full border-white/20 bg-white/10 px-4 py-1.5 text-xs text-slate-200">
              <Sparkles className="size-3.5" />
              Time awareness, reimagined
            </Badge>
            <h1 className="text-4xl leading-[1.1] font-bold text-slate-50 sm:text-5xl lg:text-6xl">
              See How Much Time You Have Left This Year
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-slate-300 md:text-lg">
              REMAIN keeps your year in perspective by showing how many days are left and visualizing progress in a
              clear circular ring so you can make intentional choices every day.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <GradientButton className="h-12 min-w-56">Start now - it&apos;s free</GradientButton>
            <a
              href="#features"
              className="text-sm font-semibold text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F1A]"
            >
              Learn more
            </a>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2} className="relative mt-10 md:mt-14">
          <GlassCard className="mx-auto max-w-4xl border-white/14 bg-[#0B0F1A]/65 p-6 md:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
              <CircularProgress progress={percentDone} daysLeft={daysLeft} daysPassed={daysPassed} />

              <div className="space-y-4">
                <div className="glass-panel rounded-2xl p-5">
                  <p className="text-xs uppercase tracking-wide text-slate-400">Current Year Snapshot</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{daysLeft} Days Left</h3>
                  <p className="mt-2 text-sm text-slate-300">Year Progress: {percentDone}% Complete</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-panel rounded-2xl p-4">
                    <CalendarClock className="size-4 text-[#22D3EE]" />
                    <p className="mt-2 text-2xl font-semibold text-white">{daysPassed}</p>
                    <p className="text-xs text-slate-400">Days passed</p>
                  </div>
                  <div className="glass-panel rounded-2xl p-4">
                    <Timer className="size-4 text-[#4ADE80]" />
                    <p className="mt-2 text-2xl font-semibold text-white">{daysLeft}</p>
                    <p className="text-xs text-slate-400">Days remaining</p>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
