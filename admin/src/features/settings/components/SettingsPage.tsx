import { useSettings, useUpdateSettings } from "../hooks/useSettings";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { ShieldAlert, Cog } from "lucide-react";
import { cn } from "@/lib/utils";

export function SettingsPage() {
  const { data: rawSettings, isLoading } = useSettings();
  const updateMutation = useUpdateSettings();

  const settings = rawSettings as any;

  if (isLoading)
    return (
      <div className="p-10 text-center text-zinc-400 font-medium text-xs animate-pulse tracking-widest uppercase">
        Loading...
      </div>
    );

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl px-6 py-8">
      <header className="space-y-0.5">
        <h1 className="text-2xl font-bold text-black tracking-tight leading-none uppercase">
          Settings
        </h1>
        <p className="text-xs text-zinc-500 font-bold uppercase tracking-tight mt-1">
          System Control & Preferences
        </p>
      </header>

      <div className="space-y-4">
        <Card className="bg-white border-zinc-200 overflow-hidden rounded-xl border shadow-none">
          <CardHeader className="p-4 border-b border-zinc-100">
            <CardTitle className="text-[11px] font-bold text-black uppercase tracking-widest">
              Airport Controls
            </CardTitle>
          </CardHeader>

          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className={cn(
                  "p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between h-32",
                  settings?.isAirportClosed
                    ? "bg-red-50 border-red-100"
                    : "bg-zinc-50 border-zinc-100 hover:bg-zinc-100/50",
                )}
              >
                <div className="flex justify-between items-start">
                  <div
                    className={cn(
                      "p-1.5 rounded-lg border",
                      settings?.isAirportClosed
                        ? "border-red-200 bg-red-100 text-red-600"
                        : "border-zinc-200 bg-white text-zinc-400",
                    )}
                  >
                    <ShieldAlert size={14} />
                  </div>
                  <Switch
                    checked={!!settings?.isAirportClosed}
                    onCheckedChange={(checked) => {
                      updateMutation.mutate({ isAirportClosed: checked });
                    }}
                    className={cn(
                      settings?.isAirportClosed
                        ? "bg-red-500"
                        : "bg-accent-blue",
                    )}
                  />
                </div>
                <div>
                  <p
                    className={cn(
                      "text-[11px] font-bold transition-colors uppercase tracking-tight",
                      settings?.isAirportClosed ? "text-red-700" : "text-black",
                    )}
                  >
                    Close Airport
                  </p>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-tight leading-tight mt-1 opacity-60">
                    Halt all ground and air activity immediately.
                  </p>
                </div>
              </div>

              <div
                className={cn(
                  "p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between h-32",
                  settings?.isSystemInMaintenance
                    ? "bg-amber-50 border-amber-100"
                    : "bg-zinc-50 border-zinc-100 hover:bg-zinc-100/50",
                )}
              >
                <div className="flex justify-between items-start">
                  <div
                    className={cn(
                      "p-1.5 rounded-lg border",
                      settings?.isSystemInMaintenance
                        ? "border-amber-200 bg-amber-100 text-amber-600"
                        : "border-zinc-200 bg-white text-zinc-400",
                    )}
                  >
                    <Cog size={14} />
                  </div>
                  <Switch
                    checked={!!settings?.isSystemInMaintenance}
                    onCheckedChange={(checked) => {
                      updateMutation.mutate({ isSystemInMaintenance: checked });
                    }}
                    className={cn(
                      settings?.isSystemInMaintenance
                        ? "bg-amber-500"
                        : "bg-accent-blue",
                    )}
                  />
                </div>
                <div>
                  <p
                    className={cn(
                      "text-[11px] font-bold transition-colors uppercase tracking-tight",
                      settings?.isSystemInMaintenance
                        ? "text-amber-700"
                        : "text-black",
                    )}
                  >
                    Maintenance Mode
                  </p>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-tight leading-tight mt-1 opacity-60">
                    Lock all new flight reservations.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl">
          <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest leading-none flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            System Status: Operational
          </div>
        </div>
      </div>
    </div>
  );
}
