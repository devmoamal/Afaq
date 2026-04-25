import { cn } from "@/lib/utils";

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
}

export function PageContainer({ children, className, animate = true }: PageContainerProps) {
  return (
    <div className={cn(
      "space-y-6 px-4 py-8",
      animate && "animate-fade-in",
      className
    )}>
      {children}
    </div>
  );
}
