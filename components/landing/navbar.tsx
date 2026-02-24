import { GradientButton } from "@/components/gradient-button";
import { SectionWrapper } from "@/components/section-wrapper";

const links = [
  { label: "Features", href: "#features" },
  { label: "Insights", href: "#insights" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

export function Navbar() {
  return (
    <SectionWrapper className="sticky top-0 z-50 py-0">
      <div className="mx-auto mt-5 flex h-16 w-full items-center justify-between rounded-full border border-white/12 bg-[#0B0F1A]/70 px-5 backdrop-blur-xl md:px-7">
        <a href="#" className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-linear-to-r from-[#7C3AED] via-[#22D3EE] to-[#EC4899]" />
          <span className="text-lg font-semibold tracking-tight text-slate-100">REMAIN</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F1A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <GradientButton asChild className="h-10 px-5 text-sm">
          <a href="#pricing">Get Started</a>
        </GradientButton>
      </div>
    </SectionWrapper>
  );
}
