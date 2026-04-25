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
        <Label className="text-[11px] font-medium text-zinc-500">
          {label}
        </Label>
      )}
      {children}
      {error && (
        <p className="text-[10px] text-red-500 font-medium ml-1">
          {error}
        </p>
      )}
    </div>
  );
}
