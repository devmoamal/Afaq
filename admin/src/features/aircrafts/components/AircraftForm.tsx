import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Aircraft, CreateAircraftPayload } from "../types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({
  model: z.string().min(1, "Model is required"),
  totalSeats: z.coerce.number().int().positive("Capacity must be positive"),
});

interface AircraftFormProps {
  initialValues?: Aircraft;
  onSubmit: (data: CreateAircraftPayload) => void;
  loading: boolean;
}

export function AircraftForm({ initialValues, onSubmit, loading }: AircraftFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<CreateAircraftPayload>({
    resolver: zodResolver(schema),
    defaultValues: initialValues ? {
      model: initialValues.model,
      totalSeats: initialValues.totalSeats,
    } : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1.5">
        <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Model Specification</Label>
        <Input 
          placeholder="e.g. Boeing 737-800"
          {...register("model")}
          className="bg-white border-zinc-200 h-9 rounded-md text-xs"
        />
        {errors.model && <p className="text-[10px] text-red-500 font-medium ml-1">{errors.model.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Capacity (Seats)</Label>
        <Input 
          type="number" 
          placeholder="e.g. 180"
          {...register("totalSeats")}
          className="bg-white border-zinc-200 h-9 rounded-md text-xs"
        />
        {errors.totalSeats && <p className="text-[10px] text-red-500 font-medium ml-1">{errors.totalSeats.message}</p>}
      </div>

      <Button type="submit" disabled={loading} className="w-full h-9 rounded-md bg-zinc-950 text-white hover:bg-zinc-800 mt-2 font-bold text-xs">
        {loading ? "Processing..." : initialValues ? "Update Asset" : "Register Asset"}
      </Button>
    </form>
  );
}
