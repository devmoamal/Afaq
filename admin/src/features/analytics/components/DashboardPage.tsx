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
    <Card className="bg-white border-zinc-100 rounded-2xl p-6 border shadow-none relative overflow-hidden group hover:border-zinc-200 transition-all">
      <div className="flex justify-between items-start mb-4">
        <span className="text-[11px] font-bold text-zinc-400  tracking-widest leading-none">
          {label}
        </span>
        <div className="text-zinc-300 group-hover:text-zinc-400 transition-colors">
          <Icon size={16} strokeWidth={2.5} />
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-3xl font-black text-zinc-900 tracking-tighter leading-none">
          {value}
        </h3>
        {percentage !== undefined && (
          <div className="flex items-center gap-1.5 pt-1">
            <div
              className={cn(
                "flex items-center gap-0.5 text-[10px] font-black tracking-tight",
                isPositive ? "text-emerald-500" : "text-red-500",
              )}
            >
              <TrendingUp
                className={cn("size-3", !isPositive && "rotate-180")}
                strokeWidth={3}
              />
              <span>
                {isPositive ? "+" : ""}
                {percentage}%
              </span>
            </div>
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">
              vs yesterday
            </span>
          </div>
        )}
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
    value: val,
  }));
};

export function DashboardPage() {
  const { data: rawData, isLoading, refetch, isRefetching } = useAnalytics();
  const data = rawData as any;
  const loading = isLoading || isRefetching;

  if (loading) return null;

  return (
    <div className="p-8 bg-[#fafafa] min-h-screen space-y-8 animate-fade-in font-sans">
      <header className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-black tracking-tight text-zinc-900 leading-none">
            Dashboard
          </h1>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          className="rounded-xl bg-white border-zinc-200 h-9 px-4 gap-2 text-[11px] font-bold text-zinc-600 transition-all active:scale-95 border hover:bg-zinc-50"
        >
          <RefreshCcw
            size={13}
            className={cn(loading && "animate-spin")}
            strokeWidth={2.5}
          />
          Refresh
        </Button>
      </header>

      {/* Top Stats */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Total Revenue"
          value={`$${(data?.totalRevenue || 0).toLocaleString()}`}
          icon={DollarSign}
          percentage={data?.percentages?.revenue}
        />
        <StatCard
          label="Total Bookings"
          value={data?.totalBookings || 0}
          icon={BookOpen}
          percentage={data?.percentages?.bookings}
        />
        <StatCard
          label="Active Flights"
          value={data?.totalFlights || 0}
          icon={Plane}
          percentage={data?.percentages?.flights}
        />
        <StatCard
          label="Total Aircrafts"
          value={data?.totalAircrafts || 0}
          icon={Activity}
        />
      </section>

      {/* Charts Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* New Bookings Chart */}
        <Card className="bg-white border-zinc-100 rounded-2xl p-6 border shadow-none overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h4 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">
                Bookings
              </h4>
            </div>
            <p className="text-xl font-black text-blue-600 tracking-tighter">
              {Math.max(...(data?.trends?.bookings || [0]))}
            </p>
          </div>
          <div className="h-[200px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={formatChartData(data?.trends?.bookings || [])}>
                <defs>
                  <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" hide />
                <Tooltip
                  contentStyle={{
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)",
                    fontSize: "10px",
                    fontWeight: "700",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  fill="url(#colorBlue)"
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between mt-2 px-1">
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">
              {formatChartData(data?.trends?.bookings || [])[0]?.name}
            </span>
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">
              {
                formatChartData(data?.trends?.bookings || [])?.slice(-1)[0]
                  ?.name
              }
            </span>
          </div>
        </Card>

        {/* Tickets Issued Chart */}
        <Card className="bg-white border-zinc-100 rounded-2xl p-6 border shadow-none overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h4 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">
                Tickets
              </h4>
            </div>
            <p className="text-xl font-black text-purple-600 tracking-tighter">
              {Math.max(...(data?.trends?.tickets || [0]))}
            </p>
          </div>
          <div className="h-[200px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={formatChartData(data?.trends?.tickets || [])}>
                <defs>
                  <linearGradient id="colorPurple" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" hide />
                <Tooltip
                  contentStyle={{
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)",
                    fontSize: "10px",
                    fontWeight: "700",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#8b5cf6"
                  strokeWidth={2.5}
                  fill="url(#colorPurple)"
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between mt-2 px-1">
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">
              {formatChartData(data?.trends?.tickets || [])[0]?.name}
            </span>
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">
              {formatChartData(data?.trends?.tickets || [])?.slice(-1)[0]?.name}
            </span>
          </div>
        </Card>

        {/* Revenue Performance Chart */}
        <Card className="bg-white border-zinc-100 rounded-2xl p-6 border shadow-none overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h4 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">
                Revenue
              </h4>
            </div>
            <p className="text-xl font-black text-orange-500 tracking-tighter">
              {Math.max(...(data?.trends?.revenue || [0]))}
            </p>
          </div>
          <div className="h-[200px] w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={formatChartData(data?.trends?.revenue || [])}>
                <defs>
                  <linearGradient id="colorOrange" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" hide />
                <Tooltip
                  contentStyle={{
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)",
                    fontSize: "10px",
                    fontWeight: "700",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#f97316"
                  strokeWidth={2.5}
                  fill="url(#colorOrange)"
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between mt-2 px-1">
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">
              {formatChartData(data?.trends?.revenue || [])[0]?.name}
            </span>
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">
              {formatChartData(data?.trends?.revenue || [])?.slice(-1)[0]?.name}
            </span>
          </div>
        </Card>

        <Card className="bg-white border-zinc-100 rounded-2xl p-6 border shadow-none overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h4 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">
                Revenue
              </h4>
              <p className="text-[10px] font-medium text-zinc-400 mt-1">
                Daily earnings (last 30 days)
              </p>
            </div>
            <p className="text-xl font-black text-emerald-500 tracking-tighter">
              ${(data?.trends?.revenue?.slice(-1)[0] || 0).toLocaleString()}
            </p>
          </div>
          <div className="h-[200px] w-full mt-auto px-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={formatChartData(data?.trends?.revenue || [])}>
                <Tooltip
                  cursor={{ fill: "#f8fafc" }}
                  contentStyle={{
                    border: "none",
                    borderRadius: "12px",
                    boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)",
                    fontSize: "10px",
                    fontWeight: "700",
                  }}
                />
                <Bar
                  dataKey="value"
                  fill="#10b981"
                  radius={[2, 2, 0, 0]}
                  barSize={6}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between mt-2 px-1">
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">
              {formatChartData(data?.trends?.revenue || [])[0]?.name}
            </span>
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-tighter">
              {formatChartData(data?.trends?.revenue || [])?.slice(-1)[0]?.name}
            </span>
          </div>
        </Card>
      </section>
    </div>
  );
}
