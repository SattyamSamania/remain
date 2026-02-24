import Image from "next/image";
import { Brain, CheckCircle2, Clock3, Gauge, Sparkles, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionWrapper } from "@/components/section-wrapper";

const features = [
  {
    title: "Beautiful Circular Time Visualization",
    description:
      "Instantly understand where your year stands with a clean progress ring that turns abstract time into a visible, actionable signal.",
    bullets: ["Live year-progress ring", "Daily recalculated metrics", "Quick milestone checkpoints"],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    icon: Gauge,
  },
  {
    title: "Daily Awareness Reminders",
    description:
      "Stay grounded in your timeline with gentle reminders that help you choose intentional tasks instead of defaulting to noise.",
    bullets: ["Morning focus prompts", "Priority nudges for the day", "Weekly reflection snapshots"],
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1200&q=80",
    icon: Clock3,
  },
];

export function Features() {
  return (
    <SectionWrapper id="features">
      <ScrollReveal className="text-center">
        <h2 className="text-3xl font-semibold text-white md:text-5xl">Be Intentional With Your Time</h2>
      </ScrollReveal>

      <div className="mt-12 space-y-10">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const reverse = index % 2 === 1;

          return (
            <ScrollReveal key={feature.title}>
              <div className="grid items-center gap-6 lg:grid-cols-2">
                <div className={reverse ? "order-2 lg:order-2" : "order-1"}>
                  <GlassCard className="overflow-hidden p-0">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      width={1200}
                      height={900}
                      className="h-[300px] w-full object-cover"
                    />
                  </GlassCard>
                </div>

                <div className={reverse ? "order-1 lg:order-1" : "order-2"}>
                  <GlassCard className="p-7 md:p-8">
                    <Badge className="rounded-full border-white/20 bg-white/10 text-slate-200">
                      <Icon className="size-3.5" />
                      Core Feature
                    </Badge>
                    <h3 className="mt-4 text-2xl font-semibold text-white md:text-3xl">{feature.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-300">{feature.description}</p>

                    <ul className="mt-5 space-y-3">
                      {feature.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-3 text-sm text-slate-300">
                          <CheckCircle2 className="size-4 text-[#4ADE80]" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      <ScrollReveal delay={0.15} className="mt-10">
        <div className="rounded-3xl border border-[#7C3AED]/50 bg-linear-to-r from-[#7C3AED]/15 via-[#22D3EE]/10 to-[#EC4899]/15 p-[1px]">
          <GlassCard className="rounded-[22px] border-0 bg-[#0B0F1A]/80 p-7 md:p-10">
            <Badge className="rounded-full bg-white/10 text-slate-200">
              <Brain className="size-3.5" />
              AI-Powered Reflection Insights
            </Badge>
            <div className="mt-4 grid gap-6 lg:grid-cols-[2fr_1fr]">
              <div>
                <h3 className="text-2xl font-semibold text-white md:text-3xl">
                  Learn from your time patterns, not just your to-do list.
                </h3>
                <p className="mt-3 max-w-2xl text-slate-300">
                  REMAIN turns your daily activity and progress rhythm into lightweight insights so you can spot
                  momentum, recover from drift, and keep your year aligned with what matters most.
                </p>
              </div>
              <div className="grid gap-3">
                <div className="glass-panel rounded-2xl p-4 text-sm text-slate-300">
                  <Sparkles className="mb-2 size-4 text-[#22D3EE]" />
                  Reflection prompts based on completion trends.
                </div>
                <div className="glass-panel rounded-2xl p-4 text-sm text-slate-300">
                  <Target className="mb-2 size-4 text-[#EC4899]" />
                  Goal alignment cues for the remaining weeks.
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
