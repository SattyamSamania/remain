import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionWrapper } from "@/components/section-wrapper";

export function Testimonial() {
  return (
    <SectionWrapper id="about">
      <div className="grid items-center gap-6 lg:grid-cols-2">
        <ScrollReveal>
          <Badge className="rounded-full border-white/20 bg-white/10 px-4 py-1 text-slate-200">Testimonial</Badge>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-5xl">How REMAIN Changes Perspective</h2>
          <p className="mt-4 max-w-xl text-slate-300">
            People use REMAIN to turn vague urgency into clear perspective so each week feels more intentional and
            less reactive.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <GlassCard className="p-7 md:p-8">
            <p className="text-lg leading-relaxed text-slate-100 md:text-xl">
              “REMAIN helped me stop treating the year like an endless runway. Seeing my remaining days in one ring
              made my decisions sharper, calmer, and far more deliberate.”
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Avatar size="lg" className="ring-2 ring-white/25">
                <AvatarImage
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
                  alt="Maya Chen"
                />
                <AvatarFallback>MC</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-white">Maya Chen</p>
                <p className="text-sm text-slate-400">Product Designer, Solstice Labs</p>
              </div>
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
