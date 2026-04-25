import { useAnalytics } from "../hooks/useAnalytics";
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import {
  RefreshCcw,
  Plane,
  BookOpen,
  Wallet,
  Ticket,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/features/auth/stores/auth.store";

// ─── helpers ────────────────────────────────────────────────────────────────

const formatChartData = (arr: number[]) =>
  arr.map((val, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (arr.length - 1 - i));
    return {
      name: d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
      value: val,
    };
  });

// ─── Skeleton components ─────────────────────────────────────────────────────

function StatCardSkeleton({ accent = false }: { accent?: boolean }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 p-5 rounded-xl border",
        accent
          ? "bg-accent-blue/5 border-accent-blue/10"
          : "bg-white border-zinc-100",
      )}
    >
      <div className="flex items-center justify-between">
        <div className="h-2.5 w-16 bg-zinc-100 rounded-full animate-pulse" />
        <div className="h-3.5 w-3.5 bg-zinc-100 rounded animate-pulse" />
      </div>
      <div>
        <div className="h-8 w-24 bg-zinc-100 rounded-lg animate-pulse" />
        <div className="h-2 w-28 bg-zinc-100 rounded-full mt-3 animate-pulse" />
      </div>
    </div>
  );
}

function SparklineSkeleton() {
  return (
    <div className="bg-white border border-zinc-100 rounded-xl p-5 flex flex-col gap-4">
      <div className="flex items-end justify-between">
        <div className="h-2.5 w-16 bg-zinc-100 rounded-full animate-pulse" />
        <div className="h-5 w-12 bg-zinc-100 rounded animate-pulse" />
      </div>
      <div className="h-[80px] w-full bg-zinc-50 rounded-lg animate-pulse" />
      <div className="flex justify-between">
        <div className="h-2 w-10 bg-zinc-100 rounded-full animate-pulse" />
        <div className="h-2 w-10 bg-zinc-100 rounded-full animate-pulse" />
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="px-6 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="h-7 w-32 bg-zinc-100 rounded-lg animate-pulse" />
        <div className="h-8 w-20 bg-zinc-100 rounded-lg animate-pulse" />
      </div>
      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCardSkeleton accent />
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
      </div>
      {/* Sparklines */}
      <div className="space-y-4">
        <div className="h-2.5 w-24 bg-zinc-100 rounded-full animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <SparklineSkeleton />
          <SparklineSkeleton />
          <SparklineSkeleton />
        </div>
      </div>
    </div>
  );
}

// ─── Stat Card ───────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  icon: Icon,
  percentage,
  accent = false,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  percentage?: number;
  accent?: boolean;
}) {
  const up = (percentage ?? 0) >= 0;

  return (
    <div
      className={cn(
        "group flex flex-col gap-4 p-5 rounded-xl border transition-all duration-200",
        accent
          ? "bg-accent-blue border-accent-blue text-white"
          : "bg-white border-zinc-100 hover:border-zinc-200",
      )}
    >
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "text-[11px] font-medium",
            accent ? "text-white/70" : "text-zinc-400",
          )}
        >
          {label}
        </span>
        <Icon
          size={14}
          className={cn(accent ? "text-white/50" : "text-zinc-300")}
          strokeWidth={2}
        />
      </div>

      <div>
        <p
          className={cn(
            "text-3xl font-bold tracking-tight leading-none",
            accent ? "text-white" : "text-zinc-900",
          )}
        >
          {value}
        </p>
        {percentage !== undefined && percentage !== null && (
          <div className="flex items-center gap-1.5 mt-2">
            {up ? (
              <TrendingUp
                size={10}
                strokeWidth={2.5}
                className={accent ? "text-white/70" : "text-emerald-500"}
              />
            ) : (
              <TrendingDown
                size={10}
                strokeWidth={2.5}
                className={accent ? "text-white/70" : "text-red-400"}
              />
            )}
            <span
              className={cn(
                "text-[11px] font-medium",
                accent
                  ? "text-white/70"
                  : up
                    ? "text-emerald-500"
                    : "text-red-400",
              )}
            >
              {up ? "+" : ""}
              {percentage}% vs yesterday
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Mini Sparkline ──────────────────────────────────────────────────────────

function Sparkline({
  label,
  data,
  color,
  total,
}: {
  label: string;
  data: number[];
  color: string;
  total: string | number;
}) {
  const chartData = formatChartData(data);
  const first = chartData[0]?.name ?? "";
  const last = chartData[chartData.length - 1]?.name ?? "";

  return (
    <div className="bg-white border border-zinc-100 rounded-xl p-5 flex flex-col gap-4">
      <div className="flex items-end justify-between">
        <span className="text-[11px] font-medium text-zinc-400">{label}</span>
        <span className="text-lg font-bold tracking-tight" style={{ color }}>
          {total}
        </span>
      </div>

      <div className="h-[80px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id={`grad-${label}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.1} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="name" hide />
            <Tooltip
              contentStyle={{
                border: "1px solid #e4e4e7",
                borderRadius: "8px",
                boxShadow: "none",
                fontSize: "11px",
                fontWeight: "600",
                color: "#18181b",
                padding: "6px 10px",
              }}
              itemStyle={{ color }}
              cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: "4 2" }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={1.5}
              fill={`url(#grad-${label})`}
              dot={false}
              animationDuration={900}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-between">
        <span className="text-[10px] font-medium text-zinc-300">{first}</span>
        <span className="text-[10px] font-medium text-zinc-300">{last}</span>
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export function DashboardPage() {
  const { data: rawData, isLoading, refetch, isRefetching } = useAnalytics();
  const data = rawData as any;

  if (isLoading || isRefetching) return <DashboardSkeleton />;

  const revenue = data?.totalRevenue ?? 0;
  const bookings = data?.totalBookings ?? 0;
  const flights = data?.totalFlights ?? 0;
  const aircrafts = data?.totalAircrafts ?? 0;

  return (
    <div className="px-6 py-8 space-y-8 font-sans animate-fade-in">
      {/* Header */}
      <header className="flex items-center justify-between">
        <h1 className="text-[20px] font-bold text-zinc-900 tracking-tight leading-none">
          Dashboard
        </h1>
        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          disabled={isRefetching}
          className="h-8 px-3 gap-1.5 text-[11px] font-medium text-zinc-500 border-zinc-200 bg-white rounded-lg hover:bg-zinc-50 shadow-none"
        >
          <RefreshCcw
            size={12}
            className={cn(isRefetching && "animate-spin")}
            strokeWidth={2}
          />
          Refresh
        </Button>
      </header>

      {/* KPI Cards & Trends */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Revenue"
              value={`${revenue.toLocaleString()} IQD`}
              icon={Wallet}
              percentage={data?.percentages?.revenue}
              accent
            />
            <StatCard
              label="Bookings"
              value={bookings}
              icon={BookOpen}
              percentage={data?.percentages?.bookings}
            />
            <StatCard
              label="Active Flights"
              value={flights}
              icon={Plane}
              percentage={data?.percentages?.flights}
            />
            <StatCard label="Aircrafts" value={aircrafts} icon={Ticket} />
          </section>

          <section>
            <p className="text-[11px] font-medium text-zinc-400 mb-4">
              30-day trends
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Sparkline
                label="Bookings"
                data={data?.trends?.bookings ?? []}
                color="#0063fc"
                total={bookings}
              />
              <Sparkline
                label="Tickets"
                data={data?.trends?.tickets ?? []}
                color="#6366f1"
                total={
                  data?.trends?.tickets?.reduce(
                    (a: number, b: number) => a + b,
                    0,
                  ) ?? 0
                }
              />
              <Sparkline
                label="Revenue"
                data={data?.trends?.revenue ?? []}
                color="#10b981"
                total={`${revenue.toLocaleString()} IQD`}
              />
            </div>
          </section>
    </div>
  );
}
