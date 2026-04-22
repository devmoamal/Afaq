import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FlightWithDetails, CreateFlightPayload, FlightStatus } from "../types";
import { useTrips } from "../../trips/hooks/useTrips";
import { useAircrafts } from "../../aircrafts/hooks/useAircrafts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({
  tripId: z.coerce.number().int().positive("Trip route is required"),
  aircraftId: z.coerce.number().int().positive("Aircraft is required"),
  departureTime: z.string().min(1, "Departure time is required"),
  arrivalTime: z.string().min(1, "Arrival time is required"),
  price: z.coerce.number().positive("Price must be positive"),
  availableSeats: z.coerce.number().int().nonnegative("Available seats must be non-negative"),
  status: z.enum(["scheduled", "delayed", "cancelled"]).default("scheduled"),
});

interface FlightFormProps {
  initialValues?: FlightWithDetails;
  onSubmit: (data: CreateFlightPayload) => void;
  loading: boolean;
}

export function FlightForm({ initialValues, onSubmit, loading }: FlightFormProps) {
  const { data: rawTrips } = useTrips();
  const { data: rawAircrafts } = useAircrafts();
  
  const trips = (rawTrips as any);
  const aircrafts = (rawAircrafts as any);

  const { register, handleSubmit, formState: { errors } } = useForm<CreateFlightPayload>({
    resolver: zodResolver(schema),
    defaultValues: initialValues ? {
      tripId: initialValues.flights.tripId,
      aircraftId: initialValues.flights.aircraftId,
      departureTime: new Date(initialValues.flights.departureTime).toISOString().slice(0, 16),
      arrivalTime: new Date(initialValues.flights.arrivalTime).toISOString().slice(0, 16),
      price: Number(initialValues.flights.price),
      availableSeats: initialValues.flights.availableSeats,
      status: initialValues.flights.status,
    } : {
      status: "scheduled" as FlightStatus,
      availableSeats: 0,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
            <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Vector Route</Label>
            <select 
                {...register("tripId")}
                className="w-full bg-white border border-zinc-200 h-9 rounded-md text-xs px-2 text-zinc-900 font-medium"
            >
                <option value="">Select Vector</option>
                {trips?.map((t: any) => (
                    <option key={t.id} value={t.id}>{t.origin} → {t.destination}</option>
                ))}
            </select>
            {errors.tripId && <p className="text-[10px] text-red-500 font-medium ml-1">{errors.tripId.message}</p>}
        </div>

        <div className="space-y-1.5">
            <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Fleet Asset</Label>
            <select 
                {...register("aircraftId")}
                className="w-full bg-white border border-zinc-200 h-9 rounded-md text-xs px-2 text-zinc-900 font-medium"
            >
                <option value="">Select Aircraft</option>
                {aircrafts?.map((a: any) => (
                    <option key={a.id} value={a.id}>{a.model} (#{a.id})</option>
                ))}
            </select>
            {errors.aircraftId && <p className="text-[10px] text-red-500 font-medium ml-1">{errors.aircraftId.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
            <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Departure</Label>
            <Input 
                type="datetime-local" 
                {...register("departureTime")}
                className="bg-white border-zinc-200 h-9 rounded-md text-xs"
            />
            {errors.departureTime && <p className="text-[10px] text-red-500 font-medium ml-1">{errors.departureTime.message}</p>}
        </div>
        <div className="space-y-1.5">
            <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Arrival</Label>
            <Input 
                type="datetime-local" 
                {...register("arrivalTime")}
                className="bg-white border-zinc-200 h-9 rounded-md text-xs"
            />
            {errors.arrivalTime && <p className="text-[10px] text-red-500 font-medium ml-1">{errors.arrivalTime.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
            <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Base Fare (USD)</Label>
            <Input 
              type="number" 
              placeholder="e.g. 299"
              {...register("price")}
              className="bg-white border-zinc-200 h-9 rounded-md text-xs"
            />
            {errors.price && <p className="text-[10px] text-red-500 font-medium ml-1">{errors.price.message}</p>}
        </div>
        <div className="space-y-1.5">
            <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Seats Allocation</Label>
            <Input 
              type="number" 
              placeholder="e.g. 180"
              {...register("availableSeats")}
              className="bg-white border-zinc-200 h-9 rounded-md text-xs"
            />
            {errors.availableSeats && <p className="text-[10px] text-red-500 font-medium ml-1">{errors.availableSeats.message}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Operational Status</Label>
        <select 
            {...register("status")}
            className="w-full bg-white border border-zinc-200 h-9 rounded-md text-xs px-2 text-zinc-900 font-medium"
        >
            <option value="scheduled">Scheduled</option>
            <option value="delayed">Delayed</option>
            <option value="cancelled">Cancelled</option>
        </select>
        {errors.status && <p className="text-[10px] text-red-500 font-medium ml-1">{errors.status.message}</p>}
      </div>

      <Button type="submit" disabled={loading} className="w-full h-9 rounded-md bg-zinc-950 text-white hover:bg-zinc-800 mt-2 font-bold text-xs shadow-sm">
        {loading ? "Processing..." : initialValues ? "Update Vector" : "Establish Vector"}
      </Button>
    </form>
  );
}
