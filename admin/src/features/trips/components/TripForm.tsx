import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Trip, CreateTripPayload } from "../types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({
  origin: z.string().min(1, "Origin is required"),
  destination: z.string().min(1, "Destination is required"),
  duration: z.coerce.number().int().positive("Duration must be positive"),
});

interface TripFormProps {
  initialValues?: Trip;
  onSubmit: (data: CreateTripPayload) => void;
  loading: boolean;
}

export function TripForm({ initialValues, onSubmit, loading }: TripFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<CreateTripPayload>({
    resolver: zodResolver(schema),
    defaultValues: initialValues ? {
      origin: initialValues.origin,
      destination: initialValues.destination,
      duration: initialValues.duration,
    } : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Origin Terminal</Label>
          <Input 
            placeholder="e.g. London"
            {...register("origin")}
            className="bg-white border-zinc-200 h-9 rounded-md text-xs placeholder:text-zinc-300"
          />
          {errors.origin && <p className="text-[10px] text-red-500 font-medium ml-1">{errors.origin.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Target Terminal</Label>
          <Input 
            placeholder="e.g. New York"
            {...register("destination")}
            className="bg-white border-zinc-200 h-9 rounded-md text-xs placeholder:text-zinc-300"
          />
          {errors.destination && <p className="text-[10px] text-red-500 font-medium ml-1">{errors.destination.message}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Operational Duration (Minutes)</Label>
        <Input 
          type="number" 
          placeholder="e.g. 480"
          {...register("duration")}
          className="bg-white border-zinc-200 h-9 rounded-md text-xs placeholder:text-zinc-300"
        />
        {errors.duration && <p className="text-[10px] text-red-500 font-medium ml-1">{errors.duration.message}</p>}
      </div>

      <Button type="submit" disabled={loading} className="w-full h-9 rounded-md bg-zinc-950 text-white hover:bg-zinc-800 mt-2 font-bold text-xs shadow-sm">
        {loading ? "Establishing..." : initialValues ? "Update Vector" : "Establish Vector"}
      </Button>
    </form>
  );
}
