import React, { useState } from "react";
import { Upload, Map as MapIcon, File as FileIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { parseMapFile, MapData } from "@/utils/map-parser";

interface FileImporterProps {
  onDataLoaded: (data: MapData) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export function FileImporter({ onDataLoaded, isLoading, setIsLoading }: FileImporterProps) {
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await parseMapFile(file);
      onDataLoaded(data);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Failed to parse file");
    } finally {
      setIsLoading(false);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-indigo-950 sm:text-5xl">
          Google Maps Pinpoint Viewer
        </h1>
        <p className="text-lg text-slate-500">
          Upload your KML, KMZ, or GeoJSON files to visualize your map data instantly.
        </p>
      </div>

      <Card
        onDragOver={(e) => e.preventDefault()}
        onDrop={onDrop}
        className="w-full relative overflow-hidden group cursor-pointer border-2 border-dashed border-slate-200 hover:border-indigo-400 transition-all duration-300 bg-white shadow-xl hover:shadow-2xl rounded-3xl p-12 text-center"
      >
        <input
          type="file"
          accept=".kml,.kmz,.geojson,.json"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className="flex flex-col items-center space-y-4">
          <div className="p-4 bg-indigo-50 rounded-full group-hover:scale-110 transition-transform duration-300">
            <Upload className="w-12 h-12 text-indigo-600" />
          </div>
          <div className="space-y-1">
            <p className="text-xl font-semibold text-slate-800">
              {isLoading ? "Processing file..." : "Click or drag to upload"}
            </p>
            <p className="text-sm text-slate-400">
              Supports .KML, .KMZ, and .GeoJSON
            </p>
          </div>
          <div className="pt-4 flex items-center gap-4 text-xs text-slate-400 font-medium">
             <div className="flex items-center gap-1.5"><MapIcon className="w-3.5 h-3.5" /> Interactive</div>
             <div className="flex items-center gap-1.5"><FileIcon className="w-3.5 h-3.5" /> No Server Uploads</div>
          </div>
        </div>
      </Card>

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm animate-in zoom-in-95 duration-200">
          {error}
        </div>
      )}
    </div>
  );
}
