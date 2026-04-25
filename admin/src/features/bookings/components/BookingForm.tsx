import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { createBookingSchema } from "@afaq/shared";
import { useFlights } from "../../flights/hooks/useFlights";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDebounce } from "@/hooks/useDebounce";
import { Plane, Plus, Trash2, User, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface BookingFormProps {
  onSubmit: (data: any) => void;
  loading: boolean;
}

export function BookingForm({ onSubmit, loading }: BookingFormProps) {
  const [flightSearch, setFlightSearch] = useState("");
  const [selectedFlightDisplay, setSelectedFlightDisplay] = useState("");
  const [isFlightDropdownOpen, setIsFlightDropdownOpen] = useState(false);
  const [availableSeats, setAvailableSeats] = useState<number | null>(null);
  const debouncedFlightSearch = useDebounce(flightSearch, 300);

  const { data: rawFlights } = useFlights(1, 10, debouncedFlightSearch, "desc", "scheduled");
  const flights = (rawFlights as any)?.data;

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createBookingSchema),
    defaultValues: {
      flightId: 0,
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      passengers: [{ passengerName: "" }],
      price: 0,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "passengers",
  });

  const selectedFlightId = watch("flightId");
  const passengers = watch("passengers");

  // Calculate total price and check seat availability
  useEffect(() => {
    if (selectedFlightId && flights) {
      const flight = flights.find((f: any) => f.id === Number(selectedFlightId));
      if (flight) {
        const totalPrice = Number(flight.price) * passengers.length;
        setValue("price", totalPrice);
        setAvailableSeats(flight.availableSeats);

        if (passengers.length > flight.availableSeats) {
          setError("passengers", { 
            type: "manual", 
            message: `Only ${flight.availableSeats} seats available on this flight.` 
          });
        } else {
          clearErrors("passengers");
        }
      }
    }
  }, [selectedFlightId, passengers.length, flights, setValue, setError, clearErrors]);

  const handleSelectFlight = (f: any) => {
    setValue("flightId", f.id);
    setSelectedFlightDisplay(`${f.trip.from} → ${f.trip.to} (FL-${f.id})`);
    setFlightSearch("");
    setIsFlightDropdownOpen(false);
    setAvailableSeats(f.availableSeats);
  };

  const isAddingDisabled = availableSeats !== null && passengers.length >= availableSeats;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-h-[80vh] overflow-y-auto px-1 pb-4">
      {/* Flight Selection */}
      <div className="space-y-1.5 relative">
        <div className="flex items-center justify-between ml-1">
          <Label className="text-[11px] font-semibold text-zinc-500">Select Flight</Label>
          {availableSeats !== null && (
            <span className={cn(
              "text-[10px] font-bold px-1.5 py-0.5 rounded",
              availableSeats === 0 ? "bg-red-50 text-red-600" : "bg-blue-50 text-accent-blue"
            )}>
              {availableSeats} Seats Left
            </span>
          )}
        </div>
        <div className="relative">
          <Input
            value={isFlightDropdownOpen ? flightSearch : selectedFlightDisplay || flightSearch}
            onChange={(e) => {
              setFlightSearch(e.target.value);
              setIsFlightDropdownOpen(true);
            }}
            onFocus={() => {
              setFlightSearch("");
              setIsFlightDropdownOpen(true);
            }}
            onBlur={() => setTimeout(() => setIsFlightDropdownOpen(false), 200)}
            placeholder={selectedFlightDisplay || "Search flights..."}
            className="bg-white border-zinc-200 h-9 rounded-md text-xs pr-8"
          />
          <input type="hidden" {...register("flightId")} />
          
          {isFlightDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-zinc-100 rounded-lg shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200">
              {flights?.length > 0 ? (
                flights.map((f: any) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleSelectFlight(f)}
                    disabled={f.availableSeats === 0}
                    className={cn(
                      "w-full px-3 py-2.5 flex flex-col items-start hover:bg-zinc-50 transition-colors border-b border-zinc-50 last:border-0",
                      f.availableSeats === 0 && "opacity-50 grayscale cursor-not-allowed"
                    )}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <Plane size={12} className="text-zinc-400" />
                        <span className="text-[12px] font-bold text-zinc-900">
                          {f.trip.from} → {f.trip.to}
                        </span>
                      </div>
                      <span className={cn(
                        "text-[9px] font-bold px-1 rounded",
                        f.availableSeats === 0 ? "text-red-500" : "text-zinc-400"
                      )}>
                        {f.availableSeats} LEFT
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] font-medium text-zinc-400 uppercase">
                        {new Date(f.departureTime).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                        })}
                      </span>
                      <span className="text-zinc-200 text-[10px]">|</span>
                      <span className="text-[10px] font-bold text-accent-blue">
                        {Number(f.price).toLocaleString()} IQD
                      </span>
                    </div>
                  </button>
                ))
              ) : (
                <div className="px-3 py-4 text-center text-zinc-400 text-[11px]">
                  No flights found
                </div>
              )}
            </div>
          )}
        </div>
        {errors.flightId && (
          <p className="text-[10px] text-red-500 font-medium ml-1">{errors.flightId.message as string}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
        {/* Customer Details */}
        <div className="space-y-4 col-span-1">
          <div className="space-y-1.5">
            <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Customer Name</Label>
            <Input
              placeholder="e.g. John Doe"
              {...register("customerName")}
              className="bg-white border-zinc-200 h-9 rounded-md text-xs"
            />
            {errors.customerName && (
              <p className="text-[10px] text-red-500 font-medium ml-1">{errors.customerName.message as string}</p>
            )}
          </div>
          
          <div className="space-y-1.5">
            <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Phone Number</Label>
            <Input
              placeholder="e.g. +964 770..."
              {...register("customerPhone")}
              className="bg-white border-zinc-200 h-9 rounded-md text-xs"
            />
            {errors.customerPhone && (
              <p className="text-[10px] text-red-500 font-medium ml-1">{errors.customerPhone.message as string}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Email Address</Label>
            <Input
              type="email"
              placeholder="e.g. customer@example.com"
              {...register("customerEmail")}
              className="bg-white border-zinc-200 h-9 rounded-md text-xs"
            />
            {errors.customerEmail && (
              <p className="text-[10px] text-red-500 font-medium ml-1">{errors.customerEmail.message as string}</p>
            )}
          </div>
        </div>

        {/* Passengers */}
        <div className="space-y-2 col-span-1 border-l border-zinc-100 pl-3">
          <div className="flex items-center justify-between mb-1">
            <Label className="text-[11px] font-semibold text-zinc-500 ml-1 uppercase tracking-wider">Passengers</Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isAddingDisabled}
              onClick={() => append({ passengerName: "" })}
              className={cn(
                "h-6 px-2 text-[9px] font-bold gap-1 rounded-md border-zinc-200",
                isAddingDisabled && "opacity-50 cursor-not-allowed"
              )}
            >
              <Plus size={10} /> Add
            </Button>
          </div>
          
          <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1 custom-scrollbar">
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Input
                    placeholder={`Passenger ${index + 1} Name`}
                    {...register(`passengers.${index}.passengerName` as const)}
                    className="bg-white border-zinc-200 h-8 rounded-md text-[11px] pl-7"
                  />
                  <User size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-300" />
                </div>
                {fields.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => remove(index)}
                    className="h-8 w-8 p-0 text-zinc-300 hover:text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={12} />
                  </Button>
                )}
              </div>
            ))}
          </div>
          {errors.passengers && (
             <p className="text-[10px] text-red-500 font-bold ml-1 flex items-center gap-1 mt-1">
               <Info size={10} /> {errors.passengers.message as string}
             </p>
          )}
        </div>
      </div>

      {/* Footer / Summary */}
      <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider">Total Price</span>
          <span className="text-lg font-bold text-black tracking-tight leading-none">
            {watch("price").toLocaleString()} <span className="text-[10px] text-zinc-400">IQD</span>
          </span>
        </div>

        <Button
          type="submit"
          disabled={loading || !!errors.passengers}
          className="h-9 px-6 bg-accent-blue text-white hover:bg-accent-blue/90 font-bold text-[11px] rounded-lg active:scale-95 transition-all shadow-md shadow-blue-100 disabled:bg-zinc-200 disabled:shadow-none"
        >
          {loading ? "Processing..." : "Confirm Booking"}
        </Button>
      </div>
    </form>
  );
}
