import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Trip as Route, CreateTripPayload as CreateRoutePayload } from "../types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";
import { NAJAF_ROUTES } from "@afaq/shared";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const schema = z.object({
  from: z.string().min(1, "Origin is required"),
  to: z.string().min(1, "Destination is required"),
  durationMinutes: z.coerce
    .number()
    .int()
    .positive("Duration must be positive"),
});

interface RouteFormProps {
  initialValues?: Route;
  onSubmit: (data: CreateRoutePayload) => void;
  loading: boolean;
}

export function RouteForm({ initialValues, onSubmit, loading }: RouteFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CreateRoutePayload>({
    resolver: zodResolver(schema),
    defaultValues: initialValues
      ? {
          from: initialValues.from,
          to: initialValues.to,
          durationMinutes: initialValues.durationMinutes,
        }
      : undefined,
  });

  const handleQuickSelect = (route: (typeof NAJAF_ROUTES)[0]) => {
    setValue("from", route.from);
    setValue("to", route.to);
    setValue("durationMinutes", route.duration);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {!initialValues && (
        <FormField label="Quick Select" className="pb-2 border-b border-zinc-100">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="w-full h-9 justify-between text-[11px] font-bold text-zinc-600 border-zinc-200 hover:bg-zinc-50"
              >
                Choose a route...
                <ChevronDown size={14} className="text-zinc-400" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[calc(100vw-4rem)] sm:w-[350px] max-h-[300px] overflow-y-auto">
              {NAJAF_ROUTES.map((route, i) => (
                <DropdownMenuItem
                  key={i}
                  className="flex flex-col items-start gap-0.5 py-2 cursor-pointer"
                  onClick={() => handleQuickSelect(route)}
                >
                  <span className="font-bold text-[12px] text-zinc-900">
                    {route.from} → {route.to}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-medium">
                    {route.duration} Minutes
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </FormField>
      )}

      <div className="grid grid-cols-2 gap-3">
        <FormField label="From" error={errors.from?.message}>
          <Input placeholder="e.g. Najaf" {...register("from")} />
        </FormField>

        <FormField label="To" error={errors.to?.message}>
          <Input placeholder="e.g. Baghdad" {...register("to")} />
        </FormField>
      </div>

      <FormField label="Time (Minutes)" error={errors.durationMinutes?.message}>
        <Input
          type="number"
          placeholder="e.g. 480"
          {...register("durationMinutes")}
        />
      </FormField>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-9 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-[11px] rounded-lg active:scale-95 transition-all mt-2"
      >
        {loading
          ? "Processing..."
          : initialValues
            ? "Update Route"
            : "Create Route"}
      </Button>
    </form>
  );
}
