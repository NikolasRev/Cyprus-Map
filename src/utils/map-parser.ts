import { kml } from "@tmcw/togeojson";
import JSZip from "jszip";

export type MapData = GeoJSON.FeatureCollection;

export const parseMapFile = async (file: File): Promise<MapData> => {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (extension === "geojson" || extension === "json") {
    const text = await file.text();
    return JSON.parse(text) as MapData;
  }

  if (extension === "kml") {
    const text = await file.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, "text/xml");
    return kml(doc) as MapData;
  }

  if (extension === "kmz") {
    const zip = await JSZip.loadAsync(file);
    const kmlFile = Object.values(zip.files).find((f) => f.name.endsWith(".kml"));
    if (!kmlFile) {
      throw new Error("No KML file found inside KMZ");
    }
    const kmlText = await kmlFile.async("string");
    const parser = new DOMParser();
    const doc = parser.parseFromString(kmlText, "text/xml");
    return kml(doc) as MapData;
  }

  throw new Error("Unsupported file format. Please upload .kml, .kmz, or .geojson");
};
