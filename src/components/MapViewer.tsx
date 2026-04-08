import React, { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, GeoJSON } from "react-leaflet";
import L from "leaflet";
import { MapData } from "@/utils/map-parser";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

// Fix for default marker icons not appearing correctly
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface MapViewerProps {
  data: MapData;
  onClear: () => void;
}

// Sub-component to fit the map bounds to the markers
function BoundsControl({ data }: { data: MapData }) {
  const map = useMap();
  
  useEffect(() => {
    if (data && data.features.length > 0) {
      const group = L.featureGroup();
      // Only include markers with valid coordinates
      data.features.forEach((feature) => {
        if (feature.geometry.type === "Point") {
          const [lng, lat] = (feature.geometry as any).coordinates;
          if (typeof lat === "number" && typeof lng === "number") {
             L.marker([lat, lng]).addTo(group);
          }
        } else if (feature.geometry.type === "LineString" || feature.geometry.type === "Polygon") {
          // Use Leaflet's internal GeoJSON bounds parsing
          L.geoJSON(feature as any).addTo(group);
        }
      });
      
      const bounds = group.getBounds();
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
      }
    }
  }, [data, map]);

  return null;
}

export function MapViewer({ data, onClear }: MapViewerProps) {
  // Extract all points for Marker rendering
  const markers = useMemo(() => {
    return data.features.filter((f) => f.geometry.type === "Point").map((f, i) => {
      const [lng, lat] = (f.geometry as any).coordinates;
      return {
        id: i,
        position: [lat, lng] as [number, number],
        name: f.properties?.name || "Unnamed point",
        description: f.properties?.description || "No description available",
      };
    });
  }, [data]);

  // For non-point features (paths, polygons), use the GeoJSON component
  const shapes = useMemo(() => {
    return data.features.filter((f) => f.geometry.type !== "Point");
  }, [data]);

  return (
    <div className="relative w-full h-[calc(100vh-120px)] rounded-3xl overflow-hidden shadow-2xl border-4 border-white animate-in zoom-in-95 duration-500">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        scrollWheelZoom={true}
        className="w-full h-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {markers.map((marker) => (
          <Marker key={marker.id} position={marker.position}>
            <Popup className="custom-popup">
              <div className="p-1 max-w-xs overflow-hidden">
                 <h3 className="text-sm font-bold text-slate-800 mb-1">{marker.name}</h3>
                 <div 
                   className="text-xs text-slate-500 max-h-40 overflow-y-auto"
                   dangerouslySetInnerHTML={{ __html: marker.description }}
                 />
              </div>
            </Popup>
          </Marker>
        ))}

        {shapes.length > 0 && (
          <GeoJSON 
            data={{ type: "FeatureCollection", features: shapes } as any} 
            style={() => ({
              color: "#4f46e5",
              weight: 3,
              opacity: 0.7,
            })}
          />
        )}

        <BoundsControl data={data} />
      </MapContainer>

      {/* Floating clear button */}
      <div className="absolute top-6 right-6 z-[1000]">
        <Button 
          variant="secondary" 
          onClick={onClear}
          className="bg-white/90 backdrop-blur hover:bg-red-50 text-slate-700 hover:text-red-600 border-none shadow-lg rounded-full px-6 flex items-center gap-2 group transition-all"
        >
          <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
          Clear Map
        </Button>
      </div>

      {/* Map Stats Badge */}
      <div className="absolute bottom-6 left-6 z-[1000] hidden sm:block">
        <div className="bg-white/90 backdrop-blur rounded-2xl px-4 py-2 border border-slate-100 shadow-xl flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400 leading-tight">Data Imported</p>
            <p className="text-sm font-semibold text-slate-800">{data.features.length} features</p>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .leaflet-container {
          background: #f8fafc;
        }
        .custom-popup .leaflet-popup-content-wrapper {
          border-radius: 12px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }
        .custom-popup .leaflet-popup-content {
          margin: 12px;
        }
        .leaflet-bar {
          border: none !important;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1) !important;
        }
        .leaflet-bar a {
          background-color: white !important;
          color: #1e293b !important;
          border-bottom: 1px solid #f1f5f9 !important;
        }
        .leaflet-bar a:hover {
          background-color: #f8fafc !important;
          color: #4f46e5 !important;
        }
        .leaflet-control-zoom-in { border-top-left-radius: 8px !important; border-top-right-radius: 8px !important; }
        .leaflet-control-zoom-out { border-bottom-left-radius: 8px !important; border-bottom-right-radius: 8px !important; }
      `}} />
    </div>
  );
}
