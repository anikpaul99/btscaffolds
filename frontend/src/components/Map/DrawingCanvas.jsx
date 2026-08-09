import React, { useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addPoint, setLinearMetres } from "../features/scaffold/scaffoldSlice";

import { calculatePerimeter, drawPolygon } from "../utils/mapHelpers";

export const DrawingCanvas = () => {
  const dispatch = useDispatch();
  const canvasRef = useRef(null);
  const { isDrawing, points } = useSelector((state) => state.scaffold.drawing);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    drawPolygon(ctx, points);
  }, [points]);

  const handleCanvasClick = (e) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    dispatch(addPoint({ x, y }));

    const newPoints = [...points, { x, y }];
    const perimeter = calculatePerimeter(newPoints);
    dispatch(setLinearMetres(perimeter));
  };

  return (
    <div className="relative bg-gray-200" style={{ height: "500px" }}>
      <canvas
        ref={canvasRef}
        width={800}
        height={500}
        onClick={handleCanvasClick}
        className="w-full h-full cursor-crosshair"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='20' height='20' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 20 0 L 0 0 0 20' fill='none' stroke='%23e5e7eb' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23grid)' /%3E%3C/svg%3E\")",
          backgroundSize: "20px 20px",
        }}
      />

      {points.length === 0 && !isDrawing && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-xs">
            <h3 className="font-semibold text-gray-900 mb-2">How to use:</h3>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Search for an address</li>
              <li>2. Click the Draw button</li>
              <li>3. Click to mark building corners</li>
              <li>4. Get instant quote!</li>
            </ol>
          </div>
        </div>
      )}
    </div>
  );
};
