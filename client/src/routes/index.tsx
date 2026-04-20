// @ts-nocheck
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search, MapPin, Calendar, Plane, ArrowRight, ShieldCheck, Clock } from "lucide-react";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
  const navigate = useNavigate();
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination || !date) return;
    navigate({ to: "/flights", search: { origin, destination, date } });
  };

  return (
    <div className="w-full flex-1 transition-colors duration-200">
      {/* Hero Section */}
      <section className="relative w-full pt-28 pb-32 overflow-hidden flex flex-col items-center justify-center border-b border-border">
        {/* Abstract Background Layer */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
             <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand/10 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-lighten" />
             <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] bg-violet-600/10 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-lighten" />
        </div>

        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/10 border border-brand/20 text-brand text-sm font-medium mb-8">
              <Plane size={16} /> Welcome to the future of flight booking
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-text-primary mb-6">
              Fly Without <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand to-violet-500">Boundaries</span>
            </h1>
            
            <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto font-medium mb-12">
              Discover seamless routing. Instant booking. No hidden fees. <br className="hidden md:block"/> Let Afaq Airlines take you exactly where you need to be.
            </p>

            {/* Flight Search Widget */}
            <form onSubmit={handleSearch} className="max-w-4xl mx-auto bg-surface/50 dark:bg-surface-soft/50 backdrop-blur-xl border border-border rounded-3xl p-3 md:p-4 flex flex-col md:flex-row gap-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
              <div className="flex-1 flex items-center gap-3 bg-surface border border-border/50 rounded-2xl px-5 py-4 focus-within:ring-2 focus-within:ring-brand/50 transition-all">
                <MapPin size={20} className="text-brand shrink-0" />
                <input value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder="From (e.g. Cairo)" className="bg-transparent text-text-primary placeholder:text-text-secondary w-full focus:outline-none text-base font-medium" required />
              </div>
              <div className="flex-1 flex items-center gap-3 bg-surface border border-border/50 rounded-2xl px-5 py-4 focus-within:ring-2 focus-within:ring-violet-500/50 transition-all">
                <MapPin size={20} className="text-violet-500 shrink-0" />
                <input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="To (e.g. Dubai)" className="bg-transparent text-text-primary placeholder:text-text-secondary w-full focus:outline-none text-base font-medium" required />
              </div>
              <div className="flex items-center gap-3 bg-surface border border-border/50 rounded-2xl px-5 py-4 focus-within:ring-2 focus-within:ring-brand/50 transition-all">
                <Calendar size={20} className="text-text-secondary shrink-0" />
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().split("T")[0]} className="bg-transparent text-text-primary w-full focus:outline-none text-base font-medium" required />
              </div>
              <button type="submit" className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-brand hover:bg-brand-hover text-white font-semibold transition-all shadow-md active:scale-[0.98]">
                <Search size={20} /> <span className="hidden md:inline">Search</span>
              </button>
            </form>
        </div>
      </section>

      {/* Feature Section */}
      <section className="w-full bg-surface-soft py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">Why Afaq Airlines?</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">Experience a booking engine designed for maximum efficiency and aesthetic pleasure.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Clock size={32} />, title: "Lightning Fast API", desc: "Our global flight data updates in real-time, giving you correct schedules and availability instantly." },
              { icon: <ShieldCheck size={32} />, title: "Secure Checkout", desc: "Enterprise-grade encryption on a strictly stateless booking engine. Book confidently." },
              { icon: <ArrowRight size={32} />, title: "Instant Boarding Pass", desc: "No need to sign up. Get your boarding pass as soon as you confirm the itinerary." },
            ].map((f, idx) => (
              <div key={idx} className="bg-surface border border-border rounded-3xl p-8 hover:shadow-lg transition-shadow group">
                <div className="w-16 h-16 rounded-2xl bg-surface-muted border border-border flex items-center justify-center text-brand mb-6 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{f.title}</h3>
                <p className="text-text-secondary leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
