import { LoginForm } from "@/features/auth/components/LoginForm";

export function LoginPage() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-[400px] relative z-10">
        <div className="flex flex-col items-center mb-10">
          <img src="/images/afaq_blue_logo.png" alt="Afaq Logo" className="h-10 w-auto mb-2" />
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.3em]">Administrator Portal</p>
        </div>

        <div className="bg-white border border-zinc-200 p-8 rounded-3xl shadow-sm">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
