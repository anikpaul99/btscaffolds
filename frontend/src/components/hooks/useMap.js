import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addPoint,
  removeLastPoint,
  clearPoints,
  setDrawingMode,
  setLinearMetres,
} from "../features/scaffold/scaffoldSlice";
import { calculatePerimeter } from "../utils/mapHelpers";

export const useMap = () => {
  const dispatch = useDispatch();
  const { points, isDrawing, linearMetres } = useSelector(
    (state) => state.scaffold.drawing
  );

  const startDrawing = useCallback(() => {
    dispatch(setDrawingMode(true));
  }, [dispatch]);

  const stopDrawing = useCallback(() => {
    dispatch(setDrawingMode(false));
  }, [dispatch]);

  const toggleDrawing = useCallback(() => {
    dispatch(setDrawingMode(!isDrawing));
  }, [dispatch, isDrawing]);

  const addMapPoint = useCallback(
    (point) => {
      dispatch(addPoint(point));
      const newPoints = [...points, point];
      const perimeter = calculatePerimeter(newPoints);
      dispatch(setLinearMetres(perimeter));
    },
    [dispatch, points]
  );

  const undoLastPoint = useCallback(() => {
    if (points.length > 0) {
      dispatch(removeLastPoint());
      const newPoints = points.slice(0, -1);
      const perimeter = calculatePerimeter(newPoints);
      dispatch(setLinearMetres(perimeter));
    }
  }, [dispatch, points]);

  const clearAllPoints = useCallback(() => {
    dispatch(clearPoints());
  }, [dispatch]);

  const handleCanvasClick = useCallback(
    (event, canvasRef) => {
      if (!isDrawing) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      addMapPoint({ x, y });
    },
    [isDrawing, addMapPoint]
  );

  return {
    // State
    points,
    isDrawing,
    linearMetres,

    // Actions
    startDrawing,
    stopDrawing,
    toggleDrawing,
    addMapPoint,
    undoLastPoint,
    clearAllPoints,
    handleCanvasClick,
  };
};
