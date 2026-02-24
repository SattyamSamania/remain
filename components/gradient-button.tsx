import { Button, type buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

type GradientButtonProps = ComponentProps<typeof Button> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export function GradientButton({
  className,
  variant,
  size = "lg",
  ...props
}: GradientButtonProps) {
  return (
    <Button
      variant={variant ?? "default"}
      size={size}
      className={cn(
        "group relative rounded-full border border-white/20 px-7 text-base font-semibold text-white shadow-[0_10px_40px_rgba(124,58,237,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_44px_rgba(124,58,237,0.38)]",
        "before:absolute before:inset-0 before:-z-10 before:rounded-full before:blur-xl before:opacity-80 before:transition-opacity before:content-[''] group-hover:before:opacity-100",
        "bg-linear-to-r from-[#7C3AED] via-[#22D3EE] to-[#EC4899] before:bg-linear-to-r before:from-[#7C3AED]/60 before:to-[#EC4899]/60",
        "focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070A14]",
        className,
      )}
      {...props}
    />
  );
}
