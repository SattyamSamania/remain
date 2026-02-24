import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/glass-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionWrapper } from "@/components/section-wrapper";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Great for getting started with awareness tracking.",
    features: ["Live day countdown", "Circular year progress", "Basic daily reminders", "Weekly summary view"],
    cta: "Start Free",
  },
  {
    name: "Pro",
    price: "$5/month",
    description: "For focused builders optimizing every remaining day.",
    features: ["Everything in Starter", "Advanced insights", "Priority routines", "Reflection prompts", "Export reports"],
    cta: "Choose Pro",
    highlighted: true,
  },
  {
    name: "Premium",
    price: "$12/month",
    description: "For teams and high-performers who want deeper visibility.",
    features: ["Everything in Pro", "AI coaching guidance", "Team dashboards", "Goal milestone tracking", "Priority support"],
    cta: "Go Premium",
  },
];

export function Pricing() {
  return (
    <SectionWrapper id="pricing">
      <ScrollReveal className="text-center">
        <h2 className="text-3xl font-semibold text-white md:text-5xl">Simple, Transparent Pricing</h2>
      </ScrollReveal>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((plan, index) => (
          <ScrollReveal key={plan.name} delay={index * 0.08}>
            <GlassCard
              className={cn(
                "h-full p-6 md:p-8",
                plan.highlighted && "scale-[1.02] border-[#7C3AED]/70 bg-[#0B0F1A] shadow-[0_12px_42px_rgba(124,58,237,0.35)]",
              )}
            >
              {plan.highlighted && (
                <p className="inline-flex rounded-full bg-linear-to-r from-[#7C3AED]/30 to-[#EC4899]/30 px-3 py-1 text-xs font-semibold text-slate-200">
                  Most Popular
                </p>
              )}
              <h3 className="mt-4 text-2xl font-semibold text-white">{plan.name}</h3>
              <p className="mt-2 text-4xl font-bold text-white">{plan.price}</p>
              <p className="mt-3 text-sm text-slate-400">{plan.description}</p>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check className="size-4 text-[#4ADE80]" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                className={cn(
                  "mt-8 h-11 w-full rounded-full text-sm font-semibold transition-all hover:-translate-y-0.5",
                  plan.highlighted
                    ? "bg-linear-to-r from-[#7C3AED] to-[#EC4899] text-white shadow-[0_10px_30px_rgba(124,58,237,0.35)]"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/10",
                )}
              >
                {plan.cta}
              </Button>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
