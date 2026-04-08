import React from "react";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Card } from "@/components/ui/card";
import { Map as MapIcon, Globe, MapPin } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-hidden">
      {/* Decorative background elements */}
      <div className="fixed -top-24 -left-24 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse pointer-events-none" />
      <div className="fixed top-1/2 -right-32 w-80 h-80 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700 pointer-events-none" />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex flex-col items-center text-center space-y-4 mb-2">
            <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600 mb-2">
              <MapIcon className="w-8 h-8" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-indigo-950 sm:text-5xl">
              Government Housing Scheme
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl">
              This interactive map identifies the eligible geographical areas and communities under the Housing Scheme for the Revitalization of Mountainous, Buffer Zone, and Disadvantaged Areas (6th Edition). Each pinpoint marks a location where applicants may be eligible for financial assistance
            </p>
          </div>

          <Card className="w-full overflow-hidden rounded-[2rem] border-none shadow-2xl bg-white p-2">
            <div className="relative aspect-video w-full min-h-[500px] lg:min-h-[600px] rounded-[1.5rem] overflow-hidden bg-slate-50">
              <iframe
                src="https://www.google.com/maps/d/embed?mid=1YcEH0ADuDGgcGr6uqboBwocV8M_AtFc&ehbc=2E312F&noprof=1"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                title="Google My Maps Embed"
              />
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
             {[
               { icon: Globe, title: "Interactive Views", desc: "Zoom and pan to explore specific regions in high detail." },
               { icon: MapPin, title: "Point Details", desc: "Click on any pin to view descriptions and associated media." },
               { icon: MapIcon, title: "Live Updates", desc: "The map is synced directly from Google My Maps cloud storage." }
             ].map((item, i) => (
               <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/50 shadow-sm transition-all hover:shadow-md">
                 <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600 shrink-0">
                   <item.icon className="w-5 h-5" />
                 </div>
                 <div>
                   <h3 className="text-sm font-bold text-indigo-950 mb-1">{item.title}</h3>
                   <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </main>

      <div className="fixed bottom-6 right-6 z-[2000]">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;
