import type { LucideIcon } from "lucide-react";

export function IconCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex h-full flex-col items-start gap-4 rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-warm)] sm:p-7">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-chilli/10 text-chilli">
        <Icon size={24} aria-hidden />
      </span>
      <h3 className="font-display text-lg text-charcoal">{title}</h3>
      <p className="text-sm leading-relaxed text-charcoal-soft">{description}</p>
    </div>
  );
}
