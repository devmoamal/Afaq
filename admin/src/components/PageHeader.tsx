import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({ title, subtitle, actions, className }: PageHeaderProps) {
  return (
    <header className={cn("flex flex-col sm:flex-row sm:items-end justify-between gap-4", className)}>
      <div className="space-y-0.5">
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight leading-none">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.3em]">
            {subtitle}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}
