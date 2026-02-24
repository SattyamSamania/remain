import { cn } from "@/lib/utils";

type SectionWrapperProps = {
  id?: string;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
};

export function SectionWrapper({
  id,
  className,
  contentClassName,
  children,
}: SectionWrapperProps) {
  return (
    <section id={id} className={cn("relative", className)}>
      <div className={cn("section-shell", contentClassName)}>{children}</div>
    </section>
  );
}
