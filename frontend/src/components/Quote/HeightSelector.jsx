import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setHeight } from "../features/scaffold/scaffoldSlice";
import { Input } from "../ui/Input";

export const HeightSelector = () => {
  const dispatch = useDispatch();
  const height = useSelector((state) => state.scaffold.quote.height);

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Building Height (Ground to gutter) in Metres
      </label>
      <Input
        type="number"
        value={height}
        onChange={(e) => {
          const value = parseFloat(e.target.value);
          if (value > 0 && value <= 20) {
            dispatch(setHeight(value));
          }
        }}
        placeholder="Enter height (e.g., 6.5)"
        min="1"
        max="20"
        step="0.5"
      />
      {/* <p className="text-xs text-gray-500 mt-1">
        Enter custom height between 1m and 20m
      </p> */}
    </div>
  );
};
