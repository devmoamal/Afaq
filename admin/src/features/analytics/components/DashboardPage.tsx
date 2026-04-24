import { useAnalytics } from "../hooks/useAnalytics";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  RefreshCcw,
  Plane,
  BookOpen,
  DollarSign,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  trendType = "up",
}: {
  label: string;
  value: string | number;
  icon: any;
  trend: string;
  trendType?: "up" | "down";
}) {
  return (
    <Card className="bg-white border-accent-blue/10 transition-all duration-300 hover:border-accent-blue/30 rounded-xl overflow-hidden group border h-32 flex flex-col justify-between">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 px-2 ">
        <CardTitle className="text-[10px] font-bold text-zinc-400 tracking-tight">
          {label}
        </CardTitle>
        <Icon
          size={12}
          className="text-zinc-300 group-hover:text-accent-blue transition-colors"
        />
      </CardHeader>
      <CardContent className="p-3.5 pt-0">
        <div className="flex flex-col gap-0.5">
          <h3 className="text-2xl font-bold text-black tracking-tighter">
            {value}
          </h3>
          <div
            className={cn(
              "flex items-center gap-1 text-[10px] font-bold tracking-tight",
              trendType === "up" ? "text-emerald-500" : "text-red-500",
            )}
          >
            <span className="opacity-80 leading-none">
              {trendType === "up" ? "↗" : "↘"}
            </span>
            <span className="opacity-90">{trend}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function StatCardSkeleton() {
  return (
    <Card className="bg-white border-accent-blue/10 rounded-xl overflow-hidden border h-32 flex flex-col justify-between">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 p-3.5 pb-0">
        <Skeleton className="h-3 w-12 bg-accent-blue/5" />
        <Skeleton className="h-3.5 w-3.5 bg-accent-blue/5 rounded-full" />
      </CardHeader>
      <CardContent className="p-3.5 pt-0">
        <Skeleton className="h-7 w-16 bg-accent-blue/5 mb-2" />
        <Skeleton className="h-2 w-20 bg-accent-blue/5" />
      </CardContent>
    </Card>
  );
}

const formatChartData = (arr: number[]) => {
  return arr.length > 0
    ? arr.map((val, i) => ({ name: `Day ${i + 1}`, value: val }))
    : Array.from({ length: 7 }).map((_, i) => ({
        name: `Day ${i + 1}`,
        value: 0,
      }));
};

export function DashboardPage() {
  const { data: rawData, isLoading, refetch, isRefetching } = useAnalytics();

  const data = rawData as any;
  const loading = isLoading || isRefetching;

  return (
    <div className="space-y-6 animate-fade-in px-6 py-8 h-full">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-0.5">
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight leading-none">
            Overview
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={loading}
            className="gap-1.5 rounded-md border-zinc-200 bg-white hover:bg-zinc-50 font-bold text-xs h-8 px-4 text-zinc-600"
          >
            <RefreshCcw size={12} className={cn(loading && "animate-spin")} />
            {loading ? "Syncing..." : "Sync"}
          </Button>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard
              label="Flights"
              value={data?.totalFlights || 0}
              icon={Plane}
              trend="+12% vs week"
              trendType="up"
            />
            <StatCard
              label="Bookings"
              value={data?.totalBookings || 0}
              icon={BookOpen}
              trend="+8% vs week"
              trendType="up"
            />
            <StatCard
              label="Revenue"
              value={(data?.totalRevenue || 0).toLocaleString() + " IQD"}
              icon={DollarSign}
              trend="+14% vs week"
              trendType="up"
            />
            <StatCard
              label="Aircrafts"
              value={data?.totalAircrafts || 0}
              icon={Activity}
              trend="Status Ready"
              trendType="up"
            />
          </>
        )}
      </section>

      <section className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="bg-white border-accent-blue/10 rounded-xl overflow-hidden min-h-[300px] flex flex-col border">
            <CardHeader className="p-4 border-b border-accent-blue/5">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-[10px] font-bold text-zinc-400 tracking-widest uppercase">
                    Density
                  </CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-8 flex-1">
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={formatChartData(data?.trends?.bookings || [])}
                  >
                    <defs>
                      <linearGradient
                        id="colorValue"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#0063fc"
                          stopOpacity={0.15}
                        />
                        <stop
                          offset="95%"
                          stopColor="#0063fc"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#0063fc10"
                    />
                    <XAxis dataKey="name" hide />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fontSize: 9,
                        fill: "#71717a",
                        fontWeight: "bold",
                      }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e4e4e7",
                        borderRadius: "8px",
                        fontSize: "10px",
                        fontWeight: "700",
                        color: "#000",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#0063fc"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorValue)"
                      animationDuration={1000}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-accent-blue/10 rounded-xl overflow-hidden min-h-[300px] flex flex-col border">
            <CardHeader className="p-4 border-b border-accent-blue/5">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-[10px] font-bold text-zinc-400 tracking-widest uppercase">
                    Revenue
                  </CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-8 flex-1">
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={formatChartData(data?.trends?.revenue || [])}
                  >
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor="#0063fc"
                          stopOpacity={0.15}
                        />
                        <stop
                          offset="95%"
                          stopColor="#0063fc"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#0063fc10"
                    />
                    <XAxis dataKey="name" hide />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fontSize: 9,
                        fill: "#0063fc88",
                        fontWeight: "bold",
                      }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #0063fc20",
                        borderRadius: "8px",
                        fontSize: "10px",
                        fontWeight: "700",
                        color: "#0063fc",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#0063fc"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorRev)"
                      animationDuration={1000}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
