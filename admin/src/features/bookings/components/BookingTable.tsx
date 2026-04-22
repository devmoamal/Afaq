import { useBookings } from "../hooks/useBookings";
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow 
} from "@/components/ui/table";
import { Hash, Phone, Mail, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function BookingTable() {
  const { data: rawData, isLoading } = useBookings();

  if (isLoading) {
    return (
      <div className="rounded-lg border border-zinc-100 bg-white overflow-hidden">
        <div className="h-40 flex items-center justify-center text-zinc-400 font-medium text-xs animate-pulse tracking-widest uppercase">
            Loading...
        </div>
      </div>
    );
  }

  const data = (rawData as any);

  if (!data?.data?.length) {
    return (
      <div className="p-16 text-center rounded-lg border border-dashed border-zinc-200 bg-zinc-50/20">
        <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
            No bookings found
        </p>
      </div>
    );
  }

  return (
    <div className="border-t border-zinc-100 bg-white overflow-hidden relative">
      <Table>
          <TableHeader className="bg-transparent">
            <TableRow className="hover:bg-transparent border-none h-10">
              <TableHead className="w-[80px] pl-4 text-[11px] font-bold uppercase tracking-widest text-zinc-400">ID</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-widest text-black">Reference</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-widest text-black">Customer</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-widest text-black">Contact</TableHead>
              <TableHead className="text-right pr-4 text-[11px] font-bold uppercase tracking-widest text-black">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.data.map((b: any) => (
              <TableRow key={b.id} className="hover:bg-zinc-50 border-zinc-100 h-14">
                <TableCell className="pl-4 font-mono text-[10px] text-zinc-400 font-bold uppercase tracking-tighter">#{b.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-md bg-accent-blue/5 border border-accent-blue/10 flex items-center justify-center">
                        <Hash size={11} className="text-accent-blue" />
                    </div>
                    <span className="font-bold text-[11px] text-black uppercase tracking-tight">{b.reference}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-7 w-7 border border-zinc-100">
                      <AvatarFallback className="bg-accent-blue text-white font-bold text-[9px] uppercase">
                         {b.customerName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="font-bold text-[13px] text-black tracking-tight leading-none">{b.customerName}</span>
                        <div className="flex items-center gap-1.5 mt-1">
                            <Mail size={10} className="text-zinc-300" />
                            <span className="text-[10px] font-medium text-zinc-400 leading-none lowercase">{b.customerEmail}</span>
                        </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-zinc-500">
                    <Phone size={11} className="text-zinc-300" />
                    <span className="text-[11px] font-bold tracking-tight text-black">{b.customerPhone}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right pr-4">
                   <div className="flex items-center justify-end gap-4">
                        <div className="flex flex-col items-end">
                            <span className="text-[11px] font-bold text-black tracking-tight">
                                {new Date(b.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                            </span>
                        </div>
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-zinc-400 hover:text-black hover:bg-zinc-100 rounded">
                            <MoreHorizontal size={14} />
                        </Button>
                   </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
      </Table>
    </div>
    </div>
  );
}
