import { LoginForm } from "@/features/auth/components/LoginForm";

export function LoginPage() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-6">
      {/* Subtle background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-blue/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[380px] relative z-10">
        {/* Logo mark */}
        <div className="flex flex-col items-center mb-8">
          <img src="/images/afaq_blue_logo.png" alt="Afaq" className="h-8 w-auto mb-4" />
          <h1 className="text-[15px] font-semibold text-zinc-900 tracking-tight">
            Sign in to Afaq
          </h1>
          <p className="text-[12px] text-zinc-400 font-normal mt-1">
            Administrator dashboard access
          </p>
        </div>

        {/* Card */}
        <div className="bg-white border border-zinc-200 p-7 rounded-xl">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
