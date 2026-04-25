import { useAnalytics } from "../hooks/useAnalytics";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import {
  RefreshCcw,
  Plane,
  BookOpen,
  DollarSign,
  TrendingUp,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function StatCard({
  label,
  value,
  icon: Icon,
  percentage,
}: {
  label: string;
  value: string | number;
  icon: any;
  percentage?: number;
}) {
  const isPositive = (percentage || 0) >= 0;

  return (
    <Card className="bg-white border-zinc-100/80 rounded-3xl p-5 border shadow-none transition-all hover:border-accent-blue/20">
      <div className="flex items-center justify-between mb-3">
        <div className="w-8 h-8 rounded-xl bg-zinc-50 flex items-center justify-center border border-zinc-100">
          <Icon size={14} className="text-zinc-400" />
        </div>
        {percentage !== undefined && (
          <span className={cn(
            "text-[10px] font-bold px-2 py-0.5 rounded-full border",
            isPositive ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-red-50 text-red-600 border-red-100"
          )}>
            {isPositive ? "+" : ""}{percentage}%
          </span>
        )}
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{label}</span>
        <h3 className="text-2xl font-bold text-zinc-900 tracking-tighter mt-0.5">{value}</h3>
      </div>
    </Card>
  );
}

const formatChartData = (arr: number[]) => {
  const labels = Array.from({ length: arr.length }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (arr.length - 1 - i));
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
  });

  return arr.map((val, i) => ({ 
    name: labels[i], 
    value: val 
  }));
};

export function DashboardPage() {
  const { data: rawData, isLoading, refetch, isRefetching } = useAnalytics();
  const data = rawData as any;
  const loading = isLoading || isRefetching;

  if (loading) return null;

  return (
    <div className="p-8 bg-[#fcfcfc] min-h-screen space-y-8 animate-fade-in">
      <header className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Analytics</h1>
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Operational Overview</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          className="rounded-xl bg-white border-zinc-200 h-9 px-4 gap-2 text-xs font-bold text-zinc-600 shadow-sm transition-all active:scale-95"
        >
          <RefreshCcw size={12} className={cn(loading && "animate-spin")} />
          Sync
        </Button>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Revenue" 
          value={(data?.totalRevenue || 0).toLocaleString()} 
          icon={DollarSign}
          percentage={data?.percentages?.revenue}
        />
        <StatCard 
          label="Bookings" 
          value={data?.totalBookings || 0} 
          icon={BookOpen}
          percentage={data?.percentages?.bookings}
        />
        <StatCard 
          label="Flights" 
          value={data?.totalFlights || 0} 
          icon={Plane}
          percentage={data?.percentages?.flights}
        />
        <StatCard 
          label="Aircrafts" 
          value={data?.totalAircrafts || 0} 
          icon={Activity}
        />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-white border-zinc-100 rounded-[2rem] p-6 border shadow-none overflow-hidden">
          <div className="flex items-center justify-between mb-8 px-2">
            <div>
              <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Revenue Growth</h4>
              <p className="text-lg font-bold text-zinc-900 tracking-tight mt-0.5">Financial Trends</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-accent-blue">
              <TrendingUp size={18} />
            </div>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={formatChartData(data?.trends?.revenue || [])}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0063fc" stopOpacity={0.08} />
                    <stop offset="95%" stopColor="#0063fc" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fill: "#a1a1aa", fontWeight: "700" }}
                  dy={10}
                />
                <Tooltip
                  contentStyle={{ border: "none", borderRadius: "12px", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)", fontSize: "10px", fontWeight: "700" }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#0063fc" 
                  strokeWidth={2.5} 
                  fill="url(#colorRev)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="bg-white border-zinc-100 rounded-[2rem] p-6 border shadow-none overflow-hidden">
          <div className="flex items-center justify-between mb-8 px-2">
            <div>
              <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Booking Volume</h4>
              <p className="text-lg font-bold text-zinc-900 tracking-tight mt-0.5">Daily Reservations</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-zinc-50 flex items-center justify-center text-zinc-400">
              <Activity size={18} />
            </div>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={formatChartData(data?.trends?.bookings || [])}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fill: "#a1a1aa", fontWeight: "700" }}
                  dy={10}
                />
                <Bar dataKey="value" fill="#18181b" radius={[4, 4, 4, 4]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-white border-zinc-100 rounded-3xl p-6 border shadow-none flex items-center gap-4">
           <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Activity size={18} />
           </div>
           <div>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none">Status</p>
              <p className="text-sm font-bold text-zinc-900 mt-1">Systems Nominal</p>
           </div>
        </Card>
        {/* Placeholder for more minimal charts or info */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-6">
           <div className="h-20 bg-zinc-50/50 rounded-3xl border border-zinc-100 border-dashed flex items-center justify-center">
              <span className="text-[9px] font-bold text-zinc-300 uppercase tracking-widest">Live Network Link</span>
           </div>
           <div className="h-20 bg-zinc-50/50 rounded-3xl border border-zinc-100 border-dashed flex items-center justify-center">
              <span className="text-[9px] font-bold text-zinc-300 uppercase tracking-widest">Fleet Monitoring</span>
           </div>
        </div>
      </section>
    </div>
  );
}
