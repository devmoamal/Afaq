import { useSettings, useUpdateSettings } from "../hooks/useSettings";
import { Switch } from "@/components/ui/switch";
import { ShieldAlert, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageContainer } from "@/components/PageContainer";
import { PageHeader } from "@/components/PageHeader";

interface ToggleRowProps {
  icon: React.ElementType;
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  danger?: boolean;
}

function ToggleRow({
  icon: Icon,
  label,
  description,
  checked,
  onChange,
  danger = false,
}: ToggleRowProps) {
  const activeColor = danger ? "text-red-500" : "text-amber-500";
  const activeBg = danger ? "bg-red-50" : "bg-amber-50";
  const activeBorder = danger ? "border-red-100" : "border-amber-100";

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 px-5 py-4 rounded-xl border transition-all duration-200",
        checked ? `${activeBg} ${activeBorder}` : "bg-white border-zinc-100",
      )}
    >
      <div className="flex items-start gap-3 min-w-0">
        <div
          className={cn(
            "mt-0.5 shrink-0 p-1.5 rounded-lg border",
            checked
              ? danger
                ? "bg-red-100 border-red-200 text-red-600"
                : "bg-amber-100 border-amber-200 text-amber-600"
              : "bg-zinc-50 border-zinc-200 text-zinc-400",
          )}
        >
          <Icon size={13} strokeWidth={2} />
        </div>
        <div>
          <p
            className={cn(
              "text-[12px] font-semibold leading-none",
              checked ? activeColor : "text-zinc-800",
            )}
          >
            {label}
          </p>
          <p className="text-[11px] text-zinc-400 mt-1 leading-snug">
            {description}
          </p>
        </div>
      </div>

      <Switch
        checked={checked}
        onCheckedChange={onChange}
        className={cn(
          "shrink-0",
          checked && (danger ? "bg-red-500" : "bg-amber-500"),
        )}
      />
    </div>
  );
}

function SettingsSkeleton() {
  return (
    <PageContainer className="max-w-xl">
      <div className="h-7 w-32 bg-zinc-100 rounded animate-pulse mb-6" />
      <div className="space-y-3 mt-6">
        <div className="h-3 w-24 bg-zinc-100 rounded animate-pulse mb-4 ml-1" />
        {[1, 2].map((i) => (
          <div key={i} className="flex items-center justify-between gap-4 px-5 py-4 rounded-xl border border-zinc-100 bg-white">
            <div className="flex items-start gap-3 w-full">
              <div className="mt-0.5 shrink-0 w-7 h-7 rounded-lg bg-zinc-100 animate-pulse" />
              <div className="space-y-2.5 w-full pt-1">
                <div className="h-3 w-32 bg-zinc-100 rounded animate-pulse" />
                <div className="h-2 w-64 bg-zinc-100 rounded animate-pulse" />
              </div>
            </div>
            <div className="shrink-0 w-9 h-5 rounded-full bg-zinc-100 animate-pulse" />
          </div>
        ))}
      </div>
    </PageContainer>
  );
}

export function SettingsPage() {
  const { data: rawSettings, isLoading } = useSettings();
  const updateMutation = useUpdateSettings();
  const settings = rawSettings as any;

  if (isLoading) return <SettingsSkeleton />;

  return (
    <PageContainer className="max-w-xl">
      <PageHeader title="Settings" />

      <div className="space-y-3 mt-6">
        <p className="text-[11px] font-medium text-zinc-400 px-1">
          System Controls
        </p>

        <ToggleRow
          icon={ShieldAlert}
          label="Close Airport"
          description="Halt all ground and air activity immediately."
          checked={!!settings?.isAirportClosed}
          onChange={(v) => updateMutation.mutate({ isAirportClosed: v })}
          danger
        />

        <ToggleRow
          icon={Wrench}
          label="Maintenance Mode"
          description="Lock all new flight reservations from the booking portal."
          checked={!!settings?.isSystemInMaintenance}
          onChange={(v) => updateMutation.mutate({ isSystemInMaintenance: v })}
        />
      </div>
    </PageContainer>
  );
}
