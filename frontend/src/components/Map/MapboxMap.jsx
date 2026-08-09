"use client";

import { useRef, useEffect, useState } from "react";
import mapboxgl from "mapbox-gl";
import MapboxDraw from "@mapbox/mapbox-gl-draw";
import { useDispatch, useSelector } from "react-redux";
import { setLinearMetres } from "../features/scaffold/scaffoldSlice";

export const MapboxMap = () => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const draw = useRef(null);
  const overlayCanvasRef = useRef(null); // ← NEW: Canvas for drawing label
  const dispatch = useDispatch();
  const address = useSelector((state) => state.scaffold.customer.address);
  const isDrawing = useSelector((state) => state.scaffold.drawing.isDrawing);
  const linearMetres = useSelector((state) => state.scaffold.drawing.linearMetres);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [error, setError] = useState(null);
  const [labelPosition, setLabelPosition] = useState(null); // ← Changed to null initially

  // Expose draw instance and map globally for snapshot utility
  useEffect(() => {
    if (draw.current && mapLoaded && map.current) {
      window.mapboxDrawInstance = draw.current;
      window.mapboxMapInstance = map.current; // ← NEW: Expose map instance
    }
  }, [mapLoaded]);

  // Initialize map
  useEffect(() => {
    if (map.current) return;

    const token = import.meta.env.VITE_MAPBOX_TOKEN;

    if (!token) {
      setError("Mapbox token not found. Please check .env file.");
      console.error("VITE_MAPBOX_TOKEN is not defined");
      return;
    }

    console.log("Initializing map...");
    mapboxgl.accessToken = token;

    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: "mapbox://styles/mapbox/satellite-v9",
        center: [153.0251, -27.4698],
        zoom: 15,
        maxZoom: 22,
        minZoom: 10,
        pitch: 0,
        bearing: 0,
        antialias: true,
        renderWorldCopies: false,

        // ⭐ CRITICAL FOR SNAPSHOT ⭐
        preserveDrawingBuffer: true,
        
        // ⭐ ADD THIS FOR CORS ⭐
        crossSourceOrigin: 'anonymous',
      });

      map.current.addControl(new mapboxgl.NavigationControl(), "top-right");

      draw.current = new MapboxDraw({
        displayControlsDefault: false,
        controls: {},
        defaultMode: "simple_select",
        styles: [
          {
            id: "gl-draw-polygon-fill",
            type: "fill",
            filter: ["all", ["==", "$type", "Polygon"]],
            paint: {
              "fill-color": "#FF792D",
              "fill-opacity": 0.25,
            },
          },
          {
            id: "gl-draw-polygon-stroke-active",
            type: "line",
            filter: ["all", ["==", "$type", "Polygon"]],
            paint: {
              "line-color": "#FF792D",
              "line-width": 3,
            },
          },
          {
            id: "gl-draw-line-inactive",
            type: "line",
            filter: ["all", ["==", "$type", "LineString"]],
            paint: {
              "line-color": "#FF792D",
              "line-width": 3,
            },
          },
          {
            id: "gl-draw-polygon-and-line-vertex-active",
            type: "circle",
            filter: ["all", ["==", "meta", "vertex"], ["==", "$type", "Point"]],
            paint: {
              "circle-radius": 7,
              "circle-color": "#FF792D",
              "circle-stroke-color": "#FFFFFF",
              "circle-stroke-width": 3,
            },
          },
          {
            id: "gl-draw-point-point-stroke-inactive",
            type: "circle",
            filter: ["all", ["==", "meta", "vertex"], ["==", "$type", "Point"]],
            paint: {
              "circle-radius": 6,
              "circle-color": "#FF792D",
              "circle-stroke-color": "#FFFFFF",
              "circle-stroke-width": 2,
            },
          },
        ],
      });

      map.current.addControl(draw.current);

      map.current.on("load", () => {
        console.log("Map loaded successfully!");
        setMapLoaded(true);
        map.current.setMaxZoom(22);
        
        // ⭐ Force a render after load ⭐
        setTimeout(() => {
          if (map.current) {
            map.current.resize();
            console.log("✅ Map ready for snapshots");
          }
        }, 1000);
      });

      map.current.on("error", (e) => {
        console.error("Map error:", e);
        setError("Failed to load map: " + e.error.message);
      });

      map.current.on("draw.create", updateArea);
      map.current.on("draw.delete", updateArea);
      map.current.on("draw.update", updateArea);

      // ⭐ Update label position when map moves/zooms
      map.current.on("move", () => {
        const data = draw.current?.getAll();
        if (data?.features.length > 0) {
          const polygon = data.features[0];
          if (polygon.geometry.type === "Polygon") {
            calculatePolygonCenter(polygon.geometry.coordinates[0]);
          }
        }
      });

      // ⭐ Redraw canvas label on resize
      map.current.on("resize", () => {
        if (overlayCanvasRef.current) {
          const canvas = overlayCanvasRef.current;
          const dpr = window.devicePixelRatio || 1;
          canvas.width = canvas.offsetWidth * dpr;
          canvas.height = canvas.offsetHeight * dpr;
          
          if (labelPosition) {
            drawLabelOnCanvas(labelPosition.x, labelPosition.y);
          }
        }
      });

      // ⭐ Add render event listener to ensure buffer is fresh ⭐
      map.current.on("render", () => {
        // Map is rendering - buffer will be updated
      });

    } catch (err) {
      console.error("Error initializing map:", err);
      setError("Failed to initialize map: " + err.message);
    }

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  // ⭐ Initialize overlay canvas
  useEffect(() => {
    if (!mapLoaded || !overlayCanvasRef.current) return;

    const canvas = overlayCanvasRef.current;
    const dpr = window.devicePixelRatio || 1;
    
    // Set canvas size to match container
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      
      if (labelPosition && linearMetres > 0) {
        drawLabelOnCanvas(labelPosition.x, labelPosition.y);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => window.removeEventListener('resize', resizeCanvas);
  }, [mapLoaded, linearMetres, labelPosition]);

  // Control drawing mode
  useEffect(() => {
    if (!draw.current || !mapLoaded) return;

    if (isDrawing) {
      draw.current.changeMode("draw_polygon");
    } else {
      draw.current.changeMode("simple_select");
    }
  }, [isDrawing, mapLoaded]);

  const updateArea = () => {
    const data = draw.current.getAll();
    if (data.features.length > 0) {
      const polygon = data.features[0];
      if (polygon.geometry.type === "Polygon") {
        const coordinates = polygon.geometry.coordinates[0];
        let perimeter = 0;

        for (let i = 0; i < coordinates.length - 1; i++) {
          const [lon1, lat1] = coordinates[i];
          const [lon2, lat2] = coordinates[i + 1];
          perimeter += getDistance(lat1, lon1, lat2, lon2);
        }

        dispatch(setLinearMetres(Math.round(perimeter * 10) / 10));
        
        // ⭐ Calculate center of polygon for label positioning
        calculatePolygonCenter(coordinates);
      }
    } else {
      dispatch(setLinearMetres(0));
    }
  };

  // ⭐ NEW: Calculate center of drawn polygon and draw label on canvas
  const calculatePolygonCenter = (coordinates) => {
    if (!map.current || coordinates.length === 0) return;

    // Calculate centroid
    let totalLat = 0;
    let totalLng = 0;
    
    coordinates.forEach(([lng, lat]) => {
      totalLng += lng;
      totalLat += lat;
    });

    const centerLng = totalLng / coordinates.length;
    const centerLat = totalLat / coordinates.length;

    // Convert geographic coordinates to pixel coordinates
    const point = map.current.project([centerLng, centerLat]);
    
    setLabelPosition({ x: point.x, y: point.y });
    drawLabelOnCanvas(point.x, point.y);
  };

  // ⭐ NEW: Draw measurement label directly on canvas overlay
  const drawLabelOnCanvas = (x, y) => {
    const canvas = overlayCanvasRef.current;
    if (!canvas || linearMetres === 0) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    
    // Clear previous drawings
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw label background
    const text = `${linearMetres.toFixed(1)}m`;
    const labelText = 'Total Length: ';
    
    // Measure text
    ctx.font = `${14 * dpr}px Arial`;
    const labelWidth = ctx.measureText(labelText).width;
    ctx.font = `bold ${18 * dpr}px Arial`;
    const valueWidth = ctx.measureText(text).width;
    
    const padding = 12 * dpr;
    const boxWidth = labelWidth + valueWidth + padding * 2;
    const boxHeight = 40 * dpr;
    
    // Position centered on point
    const boxX = x * dpr - boxWidth / 2;
    const boxY = y * dpr - boxHeight / 2;

    // Draw white border
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3 * dpr;
    ctx.fillStyle = '#FF792D';
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 8 * dpr);
    ctx.fill();
    ctx.stroke();

    // Draw text
    ctx.fillStyle = '#FFFFFF';
    ctx.textBaseline = 'middle';
    
    // "Total Length: "
    ctx.font = `${14 * dpr}px Arial`;
    ctx.fillText(labelText, boxX + padding, boxY + boxHeight / 2);
    
    // "147.5m"
    ctx.font = `bold ${18 * dpr}px Arial`;
    ctx.fillText(text, boxX + padding + labelWidth, boxY + boxHeight / 2);
  };

  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371000;
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) ** 2 +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  // Fly to searched address with smooth animation
  useEffect(() => {
    if (!address || !mapLoaded || !map.current) return;

    const geocodeAddress = async () => {
      try {
        const token = import.meta.env.VITE_MAPBOX_TOKEN;
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            address + ", Queensland, Australia"
          )}.json?access_token=${token}&limit=1`
        );
        const data = await response.json();

        if (data.features && data.features.length > 0) {
          const [lng, lat] = data.features[0].center;
          map.current.flyTo({
            center: [lng, lat],
            zoom: 19, // Closer zoom for better detail
            essential: true,
            duration: 2500, // Smooth 2.5s animation
            easing: (t) => t * (2 - t), // Ease-out animation
          });
        }
      } catch (error) {
        console.error("Geocoding error:", error);
      }
    };

    geocodeAddress();
  }, [address, mapLoaded]);

  if (error) {
    return (
      <div className="w-full h-full relative flex items-center justify-center bg-red-50">
        <div className="text-center p-6 max-w-md">
          <svg
            className="w-12 h-12 text-red-500 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-red-700 font-semibold mb-2">Map Loading Error</p>
          <p className="text-red-600 text-sm mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="w-full h-full" />

      {/* ⭐ Overlay Canvas for drawing measurement label */}
      <canvas
        ref={overlayCanvasRef}
        id="mapbox-measurement-overlay"
        className="absolute inset-0 pointer-events-none z-10"
        style={{ width: '100%', height: '100%' }}
      />

      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200 z-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF792D] mx-auto mb-4"></div>
            <p className="text-gray-600">Loading high-resolution map...</p>
            <p className="text-gray-500 text-xs mt-2">
              This may take a few seconds
            </p>
          </div>
        </div>
      )}

      {mapLoaded && !isDrawing && (
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur p-3 rounded-lg shadow-lg max-w-xs z-10">
          <h3 className="font-semibold text-gray-900 mb-2 text-sm">
            How to use:
          </h3>
          <ol className="text-xs text-gray-600 space-y-1">
            <li>1. Search for your address above</li>
            <li>2. Click the "Draw Building" button</li>
            <li>3. Click to mark building corners</li>
            <li>4. Double-click to complete</li>
            <li>5. Get instant quote!</li>
          </ol>
        </div>
      )}

      {isDrawing && (
        <div className="absolute bottom-4 left-4 bg-[#FF792D] text-white p-3 rounded-lg shadow-lg z-10 animate-pulse">
          <p className="font-semibold text-sm">🖊 Drawing Mode Active</p>
          <p className="text-xs mt-1">
            Click to mark corners, double-click to finish
          </p>
        </div>
      )}
    </div>
  );
};