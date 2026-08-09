import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setWeeklyHire } from "../features/scaffold/scaffoldSlice";

export const WeeklyHireSlider = () => {
  const dispatch = useDispatch();
  const weeklyHire = useSelector((state) => state.scaffold.quote.weeklyHire);

  const weekOptions = [
    { value: 1, label: "1" },
    { value: 2, label: "2" },
    { value: 3, label: "3" },
    { value: 4, label: "4" },
    { value: 5, label: "5+" },
  ];

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Weekly Hire
      </label>

      <div className="grid grid-cols-5 gap-2">
        {weekOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => dispatch(setWeeklyHire(option.value))}
            className={`py-2 px-3 rounded-lg border-2 transition-all text-sm font-medium ${
              weeklyHire === option.value
                ? "border-orange-500 bg-orange-50 text-orange-700"
                : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* <p className="text-xs text-gray-500 mt-2">
        Average rental duration is 2 weeks
      </p> */}
    </div>
  );
};
