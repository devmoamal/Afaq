import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useEffect } from "react";
import { FlightWithDetails, CreateFlightPayload, FlightStatus } from "../types";
import { useRoutes } from "../../routes/hooks/useRoutes";
import { useAircrafts } from "../../aircrafts/hooks/useAircrafts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";
import { useDebounce } from "@/hooks/useDebounce";
import { FLIGHT_STATUSES } from "@afaq/shared";

const schema = z.object({
  tripId: z.coerce.number().int().positive("Trip route is required"),
  aircraftId: z.coerce.number().int().positive("Aircraft is required"),
  departureTime: z.string().min(1, "Departure time is required"),
  arrivalTime: z.string().min(1, "Arrival time is required"),
  price: z.coerce.number().positive("Price must be positive"),
  availableSeats: z.coerce
    .number()
    .int()
    .nonnegative("Available seats must be non-negative"),
  status: z.enum(["scheduled", "delayed", "cancelled", "flying", "awaiting_arrival", "arrived"]).default("scheduled"),
});

interface FlightFormProps {
  initialValues?: FlightWithDetails;
  onSubmit: (data: CreateFlightPayload) => void;
  loading: boolean;
}

export function FlightForm({
  initialValues,
  onSubmit,
  loading,
}: FlightFormProps) {
  const [aircraftSearch, setAircraftSearch] = useState("");
  const [isAircraftDropdownOpen, setIsAircraftDropdownOpen] = useState(false);
  const [routeSearch, setRouteSearch] = useState("");
  const [isRouteDropdownOpen, setIsRouteDropdownOpen] = useState(false);

  const debouncedAircraftSearch = useDebounce(aircraftSearch, 300);
  const debouncedRouteSearch = useDebounce(routeSearch, 300);

  const { data: rawRoutes } = useRoutes(1, 10, debouncedRouteSearch);
  const { data: rawAircrafts } = useAircrafts(1, 10, debouncedAircraftSearch);

  const routes = (rawRoutes as any)?.data;
  const aircrafts = (rawAircrafts as any)?.data;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateFlightPayload>({
    resolver: zodResolver(schema),
    defaultValues: initialValues
      ? {
          tripId: initialValues.tripId,
          aircraftId: initialValues.aircraftId,
          departureTime: new Date(initialValues.departureTime)
            .toISOString()
            .slice(0, 16),
          arrivalTime: new Date(initialValues.arrivalTime)
            .toISOString()
            .slice(0, 16),
          price: Number(initialValues.price),
          availableSeats: initialValues.availableSeats,
          status: initialValues.status,
        }
      : {
          status: "scheduled" as FlightStatus,
          availableSeats: 0,
        },
  });
 
  useEffect(() => {
    if (initialValues?.aircraft?.model && !aircraftSearch) {
      setAircraftSearch(initialValues.aircraft.model);
    }
    if (initialValues?.trip && !routeSearch) {
      setRouteSearch(
        `${initialValues.trip.from} → ${initialValues.trip.to}`,
      );
    }
  }, [initialValues]);

  const selectedAircraftId = watch("aircraftId");

  useEffect(() => {
    if (selectedAircraftId && aircrafts && !initialValues) {
      const aircraft = aircrafts.find(
        (a: any) => a.id === Number(selectedAircraftId),
      );
      if (aircraft) {
        setValue("availableSeats", aircraft.totalSeats);
      }
    }
  }, [selectedAircraftId, aircrafts, setValue, initialValues]);

  const onFormSubmit = (data: CreateFlightPayload) => {
    const formattedData = {
      ...data,
      departureTime: new Date(data.departureTime).toISOString(),
      arrivalTime: new Date(data.arrivalTime).toISOString(),
    };
    onSubmit(formattedData);
  };

  const handleSelectAircraft = (a: any) => {
    setValue("aircraftId", a.id);
    setAircraftSearch(a.model);
    setIsAircraftDropdownOpen(false);
  };

  const handleSelectRoute = (t: any) => {
    setValue("tripId", t.id);
    setRouteSearch(`${t.from} → ${t.to}`);
    setIsRouteDropdownOpen(false);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <FormField label="Route" error={errors.tripId?.message}>
        <div className="relative">
          <Input
            value={routeSearch}
            onChange={(e) => {
              setRouteSearch(e.target.value);
              setIsRouteDropdownOpen(true);
            }}
            onFocus={() => setIsRouteDropdownOpen(true)}
            onBlur={() => setTimeout(() => setIsRouteDropdownOpen(false), 200)}
            placeholder="Search route (e.g. Najaf...)"
            className="pr-8"
          />
          <input type="hidden" {...register("tripId")} />

          {isRouteDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-zinc-100 rounded-lg shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200">
              {routes?.length > 0 ? (
                routes.map((t: any) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectRoute(t)}
                    className="w-full px-3 py-2 text-left hover:bg-zinc-50 transition-colors border-b last:border-0 border-zinc-50"
                  >
                    <p className="text-[11px] font-bold text-zinc-900">
                      {t.from} → {t.to}
                    </p>
                    <p className="text-[9px] text-zinc-400 font-medium">
                      #{t.id}
                    </p>
                  </button>
                ))
              ) : (
                <div className="px-3 py-3 text-center">
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
                    No Results
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </FormField>

      <FormField label="Aircraft" error={errors.aircraftId?.message}>
        <div className="relative">
          <Input
            value={aircraftSearch}
            onChange={(e) => {
              setAircraftSearch(e.target.value);
              setIsAircraftDropdownOpen(true);
            }}
            onFocus={() => setIsAircraftDropdownOpen(true)}
            onBlur={() =>
              setTimeout(() => setIsAircraftDropdownOpen(false), 200)
            }
            placeholder="Search aircraft..."
            className="pr-8"
          />
          <input type="hidden" {...register("aircraftId")} />

          {isAircraftDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-zinc-100 rounded-lg shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200">
              {aircrafts?.length > 0 ? (
                aircrafts.map((a: any) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => handleSelectAircraft(a)}
                    className="w-full px-3 py-2 text-left hover:bg-zinc-50 transition-colors border-b last:border-0 border-zinc-50"
                  >
                    <p className="text-[11px] font-bold text-zinc-900">
                      {a.model}
                    </p>
                    <p className="text-[9px] text-zinc-400 font-medium">
                      #{a.id} • {a.totalSeats} Seats
                    </p>
                  </button>
                ))
              ) : (
                <div className="px-3 py-3 text-center">
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
                    No Results
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </FormField>

      <div className="grid grid-cols-2 gap-3">
        <FormField label="Leaves At" error={errors.departureTime?.message}>
          <Input type="datetime-local" {...register("departureTime")} />
        </FormField>
        <FormField label="Arrival At" error={errors.arrivalTime?.message}>
          <Input type="datetime-local" {...register("arrivalTime")} />
        </FormField>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <FormField label="Price (IQD)" error={errors.price?.message}>
          <Input type="number" placeholder="e.g. 440000" {...register("price")} />
        </FormField>
        <FormField label="Seats Allocation" error={errors.availableSeats?.message}>
          <Input type="number" placeholder="e.g. 180" {...register("availableSeats")} />
        </FormField>
      </div>

      {initialValues && (
        <FormField label="Flight Status" error={errors.status?.message}>
          <select
            {...register("status")}
            className="h-9 w-full min-w-0 rounded-lg border border-zinc-200 bg-white px-3 py-1 text-sm transition-all outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/20"
          >
            <option value={FLIGHT_STATUSES.SCHEDULED}>Scheduled</option>
            <option value={FLIGHT_STATUSES.FLYING}>Flying</option>
            <option value={FLIGHT_STATUSES.AWAITING_ARRIVAL}>Awaiting Arrival</option>
            <option value={FLIGHT_STATUSES.ARRIVED}>Arrived</option>
            <option value={FLIGHT_STATUSES.DELAYED}>Delayed</option>
            <option value={FLIGHT_STATUSES.CANCELLED}>Cancelled</option>
          </select>
        </FormField>
      )}

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-9 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-[11px] rounded-lg active:scale-95 transition-all mt-2"
      >
        {loading
          ? "Processing..."
          : initialValues
            ? "Update Flight"
            : "Create Flight"}
      </Button>
    </form>
  );
}
