import React, { useState } from "react";
import { FileImporter } from "@/components/FileImporter";
import { MapViewer } from "@/components/MapViewer";
import { MapData } from "@/utils/map-parser";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  const [mapData, setMapData] = useState<MapData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleDataLoaded = (data: MapData) => {
    setMapData(data);
  };

  const handleClear = () => {
    setMapData(null);
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-hidden">
      {/* Decorative background elements */}
      <div className="fixed -top-24 -left-24 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse pointer-events-none" />
      <div className="fixed top-1/2 -right-32 w-80 h-80 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700 pointer-events-none" />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6 sm:p-12">
        {!mapData ? (
          <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center h-full">
            <FileImporter 
              onDataLoaded={handleDataLoaded} 
              isLoading={isLoading} 
              setIsLoading={setIsLoading} 
            />
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full opacity-80 animate-in fade-in slide-in-from-bottom-8 delay-300 duration-1000 fill-mode-both">
              {[
                { title: "Browser Only", desc: "Your data stays on your machine. Privacy-first by design." },
                { title: "Multi-Format", desc: "Seamlessly parse .KML, .KMZ, and .GeoJSON files from Google Maps." },
                { title: "Interactive", desc: "Click markers to view full metadata including name and descriptions." }
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-slate-100 shadow-sm">
                   <h3 className="text-sm font-bold text-indigo-950 mb-1">{item.title}</h3>
                   <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col space-y-6">
            <div className="flex items-center justify-between px-2">
               <div>
                  <h2 className="text-2xl font-bold tracking-tight text-indigo-950">Map Preview</h2>
                  <p className="text-sm text-slate-500">Visualization of your uploaded geographic data</p>
               </div>
            </div>
            <MapViewer data={mapData} onClear={handleClear} />
          </div>
        )}
      </main>

      <div className="fixed bottom-6 right-6 z-[2000]">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;
