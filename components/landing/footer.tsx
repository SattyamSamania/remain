import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { SectionWrapper } from "@/components/section-wrapper";

const columns = [
  { title: "Product", links: ["Features", "Insights", "Pricing", "Integrations"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "Cookies"] },
  { title: "Social", links: ["X", "LinkedIn", "GitHub", "YouTube"] },
];

export function Footer() {
  return (
    <SectionWrapper>
      <footer className="rounded-3xl border border-white/10 bg-[#0B0F1A]/75 p-8 md:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <a href="#" className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-linear-to-r from-[#7C3AED] via-[#22D3EE] to-[#EC4899]" />
              <span className="text-lg font-semibold text-slate-100">REMAIN</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              A time-awareness workspace built to help you see your remaining days clearly and spend them
              intentionally.
            </p>

            <div className="mt-6 flex gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                className="h-11 rounded-full border-white/15 bg-white/5 text-slate-200 placeholder:text-slate-500 focus-visible:ring-[#22D3EE]"
              />
              <Button className="h-11 rounded-full bg-white/10 px-5 text-white hover:bg-white/20">Subscribe</Button>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold text-slate-200">{column.title}</h3>
                <ul className="mt-4 space-y-2">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F1A]"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-7 bg-white/12" />
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} REMAIN. All rights reserved.</p>
      </footer>
    </SectionWrapper>
  );
}
