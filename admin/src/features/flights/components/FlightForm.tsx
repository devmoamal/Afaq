import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useEffect } from "react";
import { FlightWithDetails, CreateFlightPayload, FlightStatus } from "../types";
import { useRoutes } from "../../routes/hooks/useRoutes";
import { useAircrafts } from "../../aircrafts/hooks/useAircrafts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
          tripId: initialValues.flights.tripId,
          aircraftId: initialValues.flights.aircraftId,
          departureTime: new Date(initialValues.flights.departureTime)
            .toISOString()
            .slice(0, 16),
          arrivalTime: new Date(initialValues.flights.arrivalTime)
            .toISOString()
            .slice(0, 16),
          price: Number(initialValues.flights.price),
          availableSeats: initialValues.flights.availableSeats,
          status: initialValues.flights.status,
        }
      : {
          status: "scheduled" as FlightStatus,
          availableSeats: 0,
        },
  });

  // For initial value of aircraft search input
  useEffect(() => {
    if (initialValues?.aircrafts?.model && !aircraftSearch) {
      setAircraftSearch(initialValues.aircrafts.model);
    }
    if (initialValues?.trips && !routeSearch) {
      setRouteSearch(
        `${initialValues.trips.from} → ${initialValues.trips.to}`,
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
    // Ensure dates are valid ISO strings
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
      <div className="space-y-1.5 relative">
        <Label className="text-[11px] font-semibold text-zinc-500 ml-1">
          Route
        </Label>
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
            className="bg-white border-zinc-200 h-9 rounded-md text-xs pr-8"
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
                      #{t.id} • {t.flightNumber}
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
        {errors.tripId && (
          <p className="text-[10px] text-red-500 font-medium ml-1">
            {errors.tripId.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5 relative">
        <Label className="text-[11px] font-semibold text-zinc-500 ml-1">
          Aircraft
        </Label>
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
            className="bg-white border-zinc-200 h-9 rounded-md text-xs pr-8"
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
        {errors.aircraftId && (
          <p className="text-[10px] text-red-500 font-medium ml-1">
            {errors.aircraftId.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-[11px] font-semibold text-zinc-500 ml-1">
            Leaves At
          </Label>
          <Input
            type="datetime-local"
            {...register("departureTime")}
            className="bg-white border-zinc-200 h-9 rounded-md text-xs"
          />
          {errors.departureTime && (
            <p className="text-[10px] text-red-500 font-medium ml-1">
              {errors.departureTime.message}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label className="text-[11px] font-semibold text-zinc-500 ml-1">
            Arrival At
          </Label>
          <Input
            type="datetime-local"
            {...register("arrivalTime")}
            className="bg-white border-zinc-200 h-9 rounded-md text-xs"
          />
          {errors.arrivalTime && (
            <p className="text-[10px] text-red-500 font-medium ml-1">
              {errors.arrivalTime.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-[11px] font-semibold text-zinc-500 ml-1">
            Price (IQD)
          </Label>
          <Input
            type="number"
            placeholder="e.g. 440000"
            {...register("price")}
            className="bg-white border-zinc-200 h-9 rounded-md text-xs"
          />
          {errors.price && (
            <p className="text-[10px] text-red-500 font-medium ml-1">
              {errors.price.message}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label className="text-[11px] font-semibold text-zinc-500 ml-1">
            Seats Allocation
          </Label>
          <Input
            type="number"
            placeholder="e.g. 180"
            {...register("availableSeats")}
            className="bg-white border-zinc-200 h-9 rounded-md text-xs"
          />
          {errors.availableSeats && (
            <p className="text-[10px] text-red-500 font-medium ml-1">
              {errors.availableSeats.message}
            </p>
          )}
        </div>
      </div>

      {initialValues && (
        <div className="space-y-1.5">
          <Label className="text-[11px] font-semibold text-zinc-500 ml-1">
            Flights Status
          </Label>
          <select
            {...register("status")}
            className="w-full bg-white border border-zinc-200 h-9 rounded-md text-xs px-2 text-zinc-900 font-medium shadow-xs focus:ring-1 focus:ring-accent-blue focus:border-accent-blue outline-none transition-all"
          >
            <option value={FLIGHT_STATUSES.SCHEDULED}>Scheduled</option>
            <option value={FLIGHT_STATUSES.FLYING}>Flying</option>
            <option value={FLIGHT_STATUSES.AWAITING_ARRIVAL}>Awaiting Arrival</option>
            <option value={FLIGHT_STATUSES.ARRIVED}>Arrived</option>
            <option value={FLIGHT_STATUSES.DELAYED}>Delayed</option>
            <option value={FLIGHT_STATUSES.CANCELLED}>Cancelled</option>
          </select>
          {errors.status && (
            <p className="text-[10px] text-red-500 font-medium ml-1">
              {errors.status.message}
            </p>
          )}
        </div>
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
