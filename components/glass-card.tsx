import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type GlassCardProps = ComponentProps<typeof Card>;

export function GlassCard({ className, ...props }: GlassCardProps) {
  return (
    <Card
      className={cn(
        "glass-panel border-white/12 bg-white/6 py-0 backdrop-blur-xl transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,0,0,0.45)]",
        className,
      )}
      {...props}
    />
  );
}
