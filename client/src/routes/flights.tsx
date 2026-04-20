// @ts-nocheck
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { flightService } from "@/services/flight.service";
import { z } from "zod";
import { ArrowLeft, Clock, Armchair, ArrowRight } from "lucide-react";

const searchSchema = z.object({
  origin: z.string(),
  destination: z.string(),
  date: z.string(),
});

export const Route = createFileRoute("/flights")({
  validateSearch: searchSchema,
  component: FlightsPage,
});

function FlightsPage() {
  const { origin, destination, date } = Route.useSearch();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["public-flights", origin, destination, date],
    queryFn: () => flightService.search(origin, destination, date),
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <Link to="/" className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition">
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-white">
            {origin} → {destination}
          </h1>
          <p className="text-slate-400 text-sm">{new Date(date).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
        </div>
      </div>

      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 animate-pulse h-28" />
          ))}
        </div>
      )}

      {isError && (
        <div className="text-center py-16 text-red-400">Failed to load flights. Please try again.</div>
      )}

      {!isLoading && !isError && !data?.length && (
        <div className="text-center py-16 space-y-3">
          <p className="text-4xl">✈️</p>
          <p className="text-white font-semibold text-lg">No flights found</p>
          <p className="text-slate-400 text-sm">Try a different date or route</p>
          <Link to="/" className="inline-block mt-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm">Search again</Link>
        </div>
      )}

      <div className="space-y-3">
        {data?.map((row) => {
          const fi = row.flight_instances;
          const fl = row.flights;
          const dep = new Date(fi.departureTime);
          const arr = new Date(fi.arrivalTime);
          const durationMs = arr.getTime() - dep.getTime();
          const durationHrs = Math.floor(durationMs / 3_600_000);
          const durationMin = Math.round((durationMs % 3_600_000) / 60_000);

          return (
            <div key={fi.id} className="bg-slate-900 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 transition">
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <span className="font-mono font-semibold text-slate-300">{fl?.flightNumber}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><Clock size={11} />{durationHrs}h {durationMin}m</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{dep.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
                    <p className="text-xs text-slate-400">{fl?.origin}</p>
                  </div>
                  <div className="flex-1 flex items-center gap-2 text-slate-600">
                    <div className="h-px flex-1 bg-slate-700" />
                    <ArrowRight size={14} />
                    <div className="h-px flex-1 bg-slate-700" />
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{arr.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
                    <p className="text-xs text-slate-400">{fl?.destination}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-slate-500 text-xs">
                  <Armchair size={11} />
                  <span>{fi.availableSeats} seats left</span>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2 shrink-0">
                <p className="text-2xl font-bold text-white">${fi.price}</p>
                <Link
                  to="/book/$instanceId"
                  params={{ instanceId: String(fi.id) }}
                  search={{ price: Number(fi.price) }}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition"
                >
                  Book now
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
