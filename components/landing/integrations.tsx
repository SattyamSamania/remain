import { CalendarDays, Chrome, Compass, Github, Mail, MessagesSquare, NotepadText, Slack } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionWrapper } from "@/components/section-wrapper";

const integrationIcons = [CalendarDays, Mail, Slack, MessagesSquare, NotepadText, Chrome, Compass, Github];

export function Integrations() {
  return (
    <SectionWrapper>
      <div className="rounded-3xl border border-white/10 bg-[#0B0F1A]/80 p-8 md:p-12">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-semibold text-white md:text-5xl">Seamless Integration with Your Daily Tools</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Connect REMAIN to the apps you already use so your timeline, priorities, and daily decisions stay in one
            intentional system.
          </p>
        </ScrollReveal>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {integrationIcons.map((Icon, index) => (
            <ScrollReveal key={index} delay={index * 0.04}>
              <div className="glass-panel feature-card-hover flex aspect-square items-center justify-center rounded-2xl bg-white/5">
                <Icon className="size-7 text-slate-200" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
