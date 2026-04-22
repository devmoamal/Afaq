import { LoginForm } from "@/features/auth/components/LoginForm";
import { Card, CardContent } from "@/components/ui/card";
import { Plane } from "lucide-react";

export function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 relative overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="w-full max-w-[500px] relative z-10 animate-fade-in">
        <Card className="bg-card border-border/50 shadow-2xl p-10 lg:p-16 rounded-[3rem]">
          <CardContent className="p-0">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white text-black mb-10 rounded-3xl shadow-[0_10px_40px_rgba(255,255,255,0.1)]">
                <Plane size={32} strokeWidth={3} className="italic" />
              </div>
              <h1 className="text-5xl font-black text-white tracking-tighter uppercase italic leading-none">Afaq Admin</h1>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.6em] mt-6 ml-1">Terminal Gate Access</p>
            </div>

            <LoginForm />
            
            <div className="mt-16 pt-10 border-t border-border/50 text-center">
              <p className="text-[9px] uppercase font-black tracking-[0.4em] text-muted-foreground opacity-40 italic">
                Sector Alpha-1 Secure Protocol
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
