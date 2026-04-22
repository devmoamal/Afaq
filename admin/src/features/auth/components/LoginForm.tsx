import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authService } from "../services/auth.service";
import { useAuthStore } from "../stores/auth.store";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginSchema = z.infer<typeof loginSchema>;

export function LoginForm() {
  const login = useAuthStore((state) => state.login);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginSchema) => {
    try {
      const response = await authService.login(data);
      const { token, user } = response.data;
      login(token, user);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Corporate Identity</Label>
          <Input
            type="email"
            placeholder="admin@afaq.com"
            {...register("email")}
            className="bg-white border-zinc-200 h-10 rounded-md text-xs placeholder:text-zinc-300"
          />
          {errors.email && (
            <p className="text-[10px] text-red-500 font-medium mt-1 ml-1">{errors.email.message}</p>
          )}
        </div>
        
        <div className="space-y-1.5">
          <Label className="text-[11px] font-semibold text-zinc-500 ml-1">Access Protocol</Label>
          <Input
            type="password"
            placeholder="••••••••"
            {...register("password")}
            className="bg-white border-zinc-200 h-10 rounded-md text-xs placeholder:text-zinc-300"
          />
          {errors.password && (
            <p className="text-[10px] text-red-500 font-medium mt-1 ml-1">{errors.password.message}</p>
          )}
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-10 bg-zinc-950 text-white hover:bg-zinc-800 rounded-md font-bold text-xs shadow-sm transition-all active:scale-[0.98] mt-2"
      >
        {isSubmitting ? "Synchronizing..." : "Sign In to Terminal"}
      </Button>
    </form>
  );
}
