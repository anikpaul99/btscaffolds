import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import "leaflet-draw";
import { setLinearMetres } from "../features/scaffold/scaffoldSlice";

// Fix Leaflet default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export const MapLeaflet = () => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const drawnItems = useRef(null);
  const dispatch = useDispatch();
  const address = useSelector((state) => state.scaffold.customer.address);

  useEffect(() => {
    if (mapInstance.current) return;

    // Initialize map
    mapInstance.current = L.map(mapRef.current).setView(
      [-27.4698, 153.0251],
      15
    );

    // Add OpenStreetMap tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(mapInstance.current);

    // Initialize drawn items layer
    drawnItems.current = new L.FeatureGroup();
    mapInstance.current.addLayer(drawnItems.current);

    // Initialize draw control
    const drawControl = new L.Control.Draw({
      draw: {
        polygon: {
          shapeOptions: {
            color: "#F97316",
            fillColor: "#F97316",
            fillOpacity: 0.2,
            weight: 3,
          },
          showArea: true,
          metric: true,
        },
        polyline: false,
        rectangle: false,
        circle: false,
        marker: false,
        circlemarker: false,
      },
      edit: {
        featureGroup: drawnItems.current,
        remove: true,
      },
    });

    mapInstance.current.addControl(drawControl);

    // Handle polygon creation
    mapInstance.current.on(L.Draw.Event.CREATED, (e) => {
      drawnItems.current.clearLayers();
      const layer = e.layer;
      drawnItems.current.addLayer(layer);
      calculatePerimeter(layer);
    });

    // Handle polygon edit
    mapInstance.current.on(L.Draw.Event.EDITED, (e) => {
      e.layers.eachLayer((layer) => {
        calculatePerimeter(layer);
      });
    });

    // Handle polygon delete
    mapInstance.current.on(L.Draw.Event.DELETED, () => {
      dispatch(setLinearMetres(0));
    });

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [dispatch]);

  const calculatePerimeter = (layer) => {
    const latlngs = layer.getLatLngs()[0];
    let perimeter = 0;

    for (let i = 0; i < latlngs.length; i++) {
      const p1 = latlngs[i];
      const p2 = latlngs[(i + 1) % latlngs.length];
      perimeter += p1.distanceTo(p2);
    }

    dispatch(setLinearMetres(Math.round(perimeter * 10) / 10));
  };

  // Geocode address
  useEffect(() => {
    if (!address || !mapInstance.current) return;

    const geocodeAddress = async () => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            address + ", Queensland, Australia"
          )}`
        );
        const data = await response.json();

        if (data && data.length > 0) {
          const { lat, lon } = data[0];
          mapInstance.current.flyTo([lat, lon], 18);
        }
      } catch (error) {
        console.error("Geocoding error:", error);
      }
    };

    const debounceTimer = setTimeout(geocodeAddress, 1000);
    return () => clearTimeout(debounceTimer);
  }, [address]);

  return (
    <div className="relative" style={{ height: "500px" }}>
      <div ref={mapRef} className="w-full h-full rounded-b-lg" />

      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-lg max-w-xs z-[1000]">
        <h3 className="font-semibold text-gray-900 mb-2 text-sm">
          How to draw:
        </h3>
        <ol className="text-xs text-gray-600 space-y-1">
          <li>1. Click the polygon tool (◻️)</li>
          <li>2. Click to mark corners</li>
          <li>3. Click first point to finish</li>
          <li>4. Use edit/delete tools as needed</li>
        </ol>
      </div>
    </div>
  );
};
