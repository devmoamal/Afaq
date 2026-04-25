import { Label } from "./label";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  label?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({ label, error, children, className }: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <Label className="text-[11px] font-bold text-zinc-500 ml-1 uppercase tracking-tight">
          {label}
        </Label>
      )}
      {children}
      {error && (
        <p className="text-[10px] text-red-500 font-bold ml-1 uppercase tracking-tight">
          {error}
        </p>
      )}
    </div>
  );
}
