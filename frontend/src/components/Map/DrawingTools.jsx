"use client";
import { useDispatch, useSelector } from "react-redux";
import { Pencil, Undo2, Trash2 } from "lucide-react";
import {
  setDrawingMode,
  setLinearMetres,
} from "../features/scaffold/scaffoldSlice";
import { Button } from "../ui/Button";

export const DrawingTools = ({ drawInstance }) => {
  const dispatch = useDispatch();
  const { isDrawing, linearMetres } = useSelector(
    (state) => state.scaffold.drawing
  );

  const handleUndo = () => {
    if (!drawInstance) return;

    const allFeatures = drawInstance.getAll();
    if (allFeatures.features.length > 0) {
      const currentPolygon = allFeatures.features[0];

      if (currentPolygon.geometry.coordinates[0].length > 2) {
        // Remove last point from the polygon
        const coords = [...currentPolygon.geometry.coordinates[0]];
        coords.splice(-2, 1); // Remove second-to-last point (last point is duplicate of first)

        currentPolygon.geometry.coordinates[0] = coords;

        // Update the feature
        drawInstance.add(currentPolygon);

        // Recalculate perimeter
        calculatePerimeter(coords);
      } else {
        // If only 2 points left, clear everything
        handleClear();
      }
    }
  };

  const handleClear = () => {
    if (!drawInstance) return;

    // Delete all features
    drawInstance.deleteAll();

    // Reset perimeter
    dispatch(setLinearMetres(0));

    // Exit drawing mode if active
    if (isDrawing) {
      dispatch(setDrawingMode(false));
    }
  };

  const calculatePerimeter = (coordinates) => {
    let perimeter = 0;

    for (let i = 0; i < coordinates.length - 1; i++) {
      const [lon1, lat1] = coordinates[i];
      const [lon2, lat2] = coordinates[i + 1];
      perimeter += getDistance(lat1, lon1, lat2, lon2);
    }

    dispatch(setLinearMetres(Math.round(perimeter * 10) / 10));
  };

  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371000;
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  const hasDrawing = drawInstance && drawInstance.getAll().features.length > 0;

  return (
    <div className="flex flex-wrap items-center gap-2 w-full">
      <Button
        variant="primary"
        onClick={() => dispatch(setDrawingMode(!isDrawing))}
        className="flex items-center gap-2 bg-[#FF792D] hover:bg-[#FF6B1A] text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-all"
      >
        <Pencil className="w-4 h-4" />
        {isDrawing ? "Stop Drawing" : "Draw Building"}
      </Button>

      <Button
        variant="ghost"
        onClick={handleUndo}
        disabled={!hasDrawing}
        title="Undo last point"
        className="p-2 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Undo2 className="w-4 h-4 text-gray-700" />
      </Button>

      <Button
        variant="ghost"
        onClick={handleClear}
        disabled={!hasDrawing}
        title="Clear all points"
        className="p-2 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Trash2 className="w-4 h-4 text-gray-700" />
      </Button>

      {linearMetres > 0 && (
        <div className="ml-auto bg-[#FF792D]/10 text-[#FF792D] px-3 py-1 rounded-lg font-semibold text-sm whitespace-nowrap">
          Total: {linearMetres.toFixed(1)}m
        </div>
      )}
    </div>
  );
};
