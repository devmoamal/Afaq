// @ts-nocheck
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { bookingService } from "@/services/booking.service";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Plus, Minus } from "lucide-react";

const bookSchema = z.object({
  customerName: z.string().min(1, "Required"),
  customerPhone: z.string().min(1, "Required"),
  customerEmail: z.string().email("Invalid email"),
  passengers: z.array(z.object({
    passengerName: z.string().min(1, "Required"),
    seatNumber: z.string().optional(),
  })).min(1),
});
type BookForm = z.infer<typeof bookSchema>;

export const Route = createFileRoute("/book/$instanceId")({
  validateSearch: z.object({ price: z.number() }),
  component: BookPage,
});

function BookPage() {
  const { instanceId } = Route.useParams();
  const { price } = Route.useSearch();
  const navigate = useNavigate();

  const { register, control, handleSubmit, watch, formState: { errors } } = useForm<BookForm>({
    resolver: zodResolver(bookSchema),
    defaultValues: { passengers: [{ passengerName: "", seatNumber: "" }] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "passengers" });
  const passengerCount = watch("passengers").length;
  const total = (price * passengerCount).toFixed(2);

  const mutation = useMutation({
    mutationFn: (data: BookForm) =>
      bookingService.book({
        flightInstanceId: Number(instanceId),
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        customerEmail: data.customerEmail,
        passengers: data.passengers,
        price,
      }),
    onSuccess: (data) => {
      navigate({ to: "/confirmation", search: { reference: data.booking.reference, name: data.booking.customerName } });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Complete Your Booking</h1>
        <p className="text-slate-400 text-sm mt-1">Flight #{instanceId} · ${price} per passenger</p>
      </div>

      <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="space-y-6">
        {/* Contact info */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
          <h2 className="text-white font-semibold">Contact Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Full Name</label>
              <input {...register("customerName")} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" placeholder="John Doe" />
              {errors.customerName && <p className="text-red-400 text-xs mt-1">{errors.customerName.message}</p>}
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Phone</label>
              <input {...register("customerPhone")} type="tel" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" placeholder="+1 234 567 890" />
              {errors.customerPhone && <p className="text-red-400 text-xs mt-1">{errors.customerPhone.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm text-slate-400 mb-1">Email</label>
              <input {...register("customerEmail")} type="email" className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" placeholder="john@example.com" />
              {errors.customerEmail && <p className="text-red-400 text-xs mt-1">{errors.customerEmail.message}</p>}
            </div>
          </div>
        </div>

        {/* Passengers */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-white font-semibold">Passengers</h2>
            <button type="button" onClick={() => append({ passengerName: "", seatNumber: "" })} className="flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300 transition">
              <Plus size={15} /> Add Passenger
            </button>
          </div>
          {fields.map((field, i) => (
            <div key={field.id} className="flex items-start gap-3 bg-slate-800/50 rounded-xl p-4">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Full Name</label>
                  <input {...register(`passengers.${i}.passengerName`)} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Passenger name" />
                  {errors.passengers?.[i]?.passengerName && <p className="text-red-400 text-xs mt-1">Required</p>}
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Seat (optional)</label>
                  <input {...register(`passengers.${i}.seatNumber`)} className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" placeholder="e.g. 14A" />
                </div>
              </div>
              {fields.length > 1 && (
                <button type="button" onClick={() => remove(i)} className="mt-6 p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 transition">
                  <Minus size={15} />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm">{passengerCount} passenger{passengerCount > 1 ? "s" : ""} × ${price}</p>
            <p className="text-2xl font-bold text-white">${total}</p>
          </div>
          <button type="submit" disabled={mutation.isPending} className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition disabled:opacity-50">
            {mutation.isPending ? "Booking…" : "Confirm Booking"}
          </button>
        </div>
      </form>
    </div>
  );
}
