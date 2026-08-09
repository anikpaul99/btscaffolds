import { useState, useEffect } from "react";
import { AddressSearch } from "./AddressSearch";
import { MapboxMap } from "./MapboxMap";
import { DrawingTools } from "./DrawingTools";

export const MapContainer = () => {
  const [drawInstance, setDrawInstance] = useState(null);

  // Check for draw instance availability
  useEffect(() => {
    const checkDrawInstance = setInterval(() => {
      if (window.mapboxDrawInstance) {
        setDrawInstance(window.mapboxDrawInstance);
        clearInterval(checkDrawInstance);
      }
    }, 100);

    return () => clearInterval(checkDrawInstance);
  }, []);

  return (
    <div className="relative bg-white rounded-lg shadow-lg overflow-hidden h-full flex flex-col md:min-h-[700px]">
      {/* Overlay Search and Tools on Map */}
      <div className="relative z-20 flex flex-col gap-3 p-4">
        <AddressSearch />
        <DrawingTools drawInstance={drawInstance} />
      </div>

      {/* Map takes remaining space */}
      <div className="flex-grow relative">
        <MapboxMap />
      </div>
    </div>
  );
};
