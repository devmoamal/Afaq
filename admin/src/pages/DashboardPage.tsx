import { useQuery } from "@tanstack/react-query";
import { aircraftService } from "@/services/aircraft.service";
import { flightService } from "@/services/flight.service";
import { flightInstanceService } from "@/services/flightInstance.service";
import { bookingService } from "@/services/booking.service";
import { Plane, PlaneTakeoff, Calendar, BookOpen } from "lucide-react";

function StatCard({ label, value, icon: Icon, color }: { label: string; value?: number; icon: React.ElementType; color: string }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}><Icon size={22} /></div>
      <div>
        <p className="text-slate-400 text-sm">{label}</p>
        <p className="text-2xl font-bold text-white">{value ?? "—"}</p>
      </div>
    </div>
  );
}

export function DashboardPage() {
  const { data: aircrafts } = useQuery({ queryKey: ["aircrafts"], queryFn: aircraftService.getAll });
  const { data: flights } = useQuery({ queryKey: ["flights"], queryFn: flightService.getAll });
  const { data: instances } = useQuery({ queryKey: ["flight-instances"], queryFn: flightInstanceService.getAll });
  const { data: bookings } = useQuery({ queryKey: ["bookings", 1], queryFn: () => bookingService.getAll(1, 1) });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Overview of your airline operations</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Aircrafts" value={aircrafts?.length} icon={Plane} color="bg-blue-600/20 text-blue-400" />
        <StatCard label="Flights" value={flights?.length} icon={PlaneTakeoff} color="bg-emerald-600/20 text-emerald-400" />
        <StatCard label="Schedules" value={instances?.length} icon={Calendar} color="bg-purple-600/20 text-purple-400" />
        <StatCard label="Total Bookings" value={bookings?.total} icon={BookOpen} color="bg-amber-600/20 text-amber-400" />
      </div>
    </div>
  );
}
