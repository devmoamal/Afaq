import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminService } from "../services/admin.service";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, ShieldCheck, Mail, Pencil, Ban } from "lucide-react";
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger 
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Security credential must be at least 6 characters"),
});

export function AdminsPage() {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data: rawAdmins, isLoading } = useQuery({ 
    queryKey: ["admins"], 
    queryFn: adminService.getAll 
  });

  const admins = (rawAdmins as any);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<any>({
    resolver: zodResolver(schema),
  });

  const createMutation = useMutation({
    mutationFn: adminService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] });
      setOpen(false);
      reset();
      toast.success("Admin created successfully");
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const deleteMutation = useMutation({
    mutationFn: adminService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] });
      toast.success("Admin deleted");
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const onSubmit = (data: any) => {
    createMutation.mutate(data);
  };

  if (isLoading) return <div className="p-10 text-center text-zinc-400 font-medium text-xs animate-pulse tracking-widest uppercase">Loading...</div>;

  return (
    <div className="space-y-6 animate-fade-in px-6 py-8 h-full">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-0.5">
          <h1 className="text-2xl font-bold text-black tracking-tight leading-none uppercase">Admins</h1>
          <p className="text-xs text-zinc-500 font-medium tracking-tight mt-1">
            {admins?.length || 0} active administrators found
          </p>
        </div>

        <div className="flex items-center gap-2">
            <button className="text-[11px] font-bold text-zinc-400 h-8 px-3 hover:text-black transition-colors flex items-center gap-2 uppercase tracking-wider">
                <Mail size={12} /> Support
            </button>
            <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm" className="h-8 px-4 rounded-md bg-accent-blue text-white hover:bg-primary-dark font-bold text-xs gap-2">
                <Plus size={14} /> Add Admin
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-white border-zinc-200 p-0 overflow-hidden rounded-xl max-w-sm border shadow-none">
                <DialogHeader className="p-4 border-b border-zinc-100">
                <DialogTitle className="text-sm font-bold text-black">New Administrator</DialogTitle>
                </DialogHeader>
                <div className="p-4">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-1.5">
                        <Label className="text-[11px] font-bold text-zinc-500 uppercase">Full Name</Label>
                        <Input 
                            placeholder="Afaq Commander" 
                            {...register("name")}
                            className="bg-white border-zinc-200 h-9 rounded-md text-xs text-black"
                        />
                        {errors.name && <p className="text-[10px] text-red-500 font-medium mt-1">{errors.name.message as string}</p>}
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-[11px] font-bold text-zinc-500 uppercase">Email</Label>
                        <Input 
                            placeholder="admin@afaq.com" 
                            {...register("email")}
                            className="bg-white border-zinc-200 h-9 rounded-md text-xs text-black"
                        />
                        {errors.email && <p className="text-[10px] text-red-500 font-medium mt-1">{errors.email.message as string}</p>}
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-[11px] font-bold text-zinc-500 uppercase">Password</Label>
                        <Input 
                            type="password"
                            placeholder="••••••••" 
                            {...register("password")}
                            className="bg-white border-zinc-200 h-9 rounded-md text-xs text-black"
                        />
                        {errors.password && <p className="text-[10px] text-red-500 font-medium mt-1">{errors.password.message as string}</p>}
                    </div>
                    <Button type="submit" disabled={createMutation.isPending} className="w-full h-9 rounded-md bg-accent-blue text-white hover:bg-primary-dark mt-2 font-bold text-xs uppercase">
                    {createMutation.isPending ? "Adding..." : "Create Admin"}
                    </Button>
                </form>
                </div>
            </DialogContent>
            </Dialog>
        </div>
      </header>

      <div className="border-t border-zinc-100 bg-white">
        <Table>
          <TableHeader className="bg-transparent">
            <TableRow className="hover:bg-transparent border-none h-10">
              <TableHead className="w-[300px] pl-4 text-[11px] font-bold text-zinc-400 uppercase tracking-widest">Administrator</TableHead>
              <TableHead className="text-[11px] font-bold text-black uppercase tracking-widest">ID</TableHead>
              <TableHead className="text-[11px] font-bold text-black uppercase tracking-widest">Status</TableHead>
              <TableHead className="text-[11px] font-bold text-black uppercase tracking-widest">Joined</TableHead>
              <TableHead className="text-right pr-4 text-[11px] font-bold text-black uppercase tracking-widest">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {admins?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-40 text-center text-zinc-400 font-semibold text-xs uppercase tracking-widest">
                    No admins detected.
                  </TableCell>
                </TableRow>
              )}
              {admins?.map((admin: any) => (
                <TableRow key={admin.id} className="hover:bg-zinc-50 border-zinc-100 h-14">
                  <TableCell className="pl-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8 border border-zinc-100">
                        <AvatarFallback className="bg-accent-blue text-white font-bold text-[10px] uppercase">
                            {admin.name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                          <span className="font-bold text-[13px] text-black tracking-tight leading-none">{admin.name}</span>
                          <span className="text-[10px] text-zinc-400 font-medium lowercase leading-none mt-1">{admin.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-[10px] text-zinc-400 font-bold uppercase tracking-tighter">#{admin.id}</span>
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[9px] font-bold uppercase tracking-wider border border-emerald-100 leading-none h-5">
                        Active
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-tight">April 2026</span>
                  </TableCell>
                  <TableCell className="text-right pr-4">
                    <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-zinc-400 hover:text-black hover:bg-zinc-100 rounded">
                            <Pencil size={12} />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-zinc-400 hover:text-accent-blue hover:bg-accent-blue/5 rounded">
                            <Ban size={12} />
                        </Button>
                        <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-7 w-7 p-0 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded"
                            onClick={() => {
                                if (confirm("Delete this administrator?")) {
                                    deleteMutation.mutate(admin.id);
                                }
                            }}
                        >
                            <Trash2 size={12} />
                        </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    </div>
    </div>
  );
}
