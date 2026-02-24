import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionWrapper } from "@/components/section-wrapper";
import { GlassCard } from "@/components/glass-card";

const insightCards = [
  {
    value: "285",
    label: "Days Passed",
    description: "Most of your year is already written. Review your pacing and make the remaining days intentional.",
  },
  {
    value: "78%",
    label: "Year Completed",
    description: "A clear completion marker helps you decide what goals deserve attention right now.",
  },
  {
    value: "80",
    label: "Days Remaining",
    description: "A finite timeline creates focus and momentum for your next meaningful milestone.",
  },
];

export function Insights() {
  return (
    <SectionWrapper id="insights">
      <ScrollReveal className="text-center">
        <h2 className="text-3xl font-semibold text-white md:text-5xl">Performance Insights for Your Time</h2>
      </ScrollReveal>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {insightCards.map((card, index) => (
          <ScrollReveal key={card.label} delay={index * 0.08}>
            <GlassCard className="feature-card-hover h-full p-6 md:p-8">
              <p className="text-4xl font-bold text-white md:text-5xl">{card.value}</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-100">{card.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{card.description}</p>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
