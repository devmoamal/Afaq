import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Aircraft, CreateAircraftPayload } from "../types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";

const schema = z.object({
  model: z.string().min(1, "Model is required"),
  totalSeats: z.coerce.number().int().positive("Capacity must be positive"),
});

interface AircraftFormProps {
  initialValues?: Aircraft;
  onSubmit: (data: CreateAircraftPayload) => void;
  loading: boolean;
}

export function AircraftForm({
  initialValues,
  onSubmit,
  loading,
}: AircraftFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateAircraftPayload>({
    resolver: zodResolver(schema),
    defaultValues: initialValues
      ? {
          model: initialValues.model,
          totalSeats: initialValues.totalSeats,
        }
      : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <FormField label="Model" error={errors.model?.message}>
        <Input placeholder="e.g. Boeing 737-800" {...register("model")} />
      </FormField>

      <FormField label="Capacity (Seats)" error={errors.totalSeats?.message}>
        <Input
          type="number"
          placeholder="e.g. 180"
          {...register("totalSeats")}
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
            ? "Update Asset"
            : "Register Asset"}
      </Button>
    </form>
  );
}
