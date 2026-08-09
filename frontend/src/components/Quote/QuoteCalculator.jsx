
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setLinearMetres } from "../features/scaffold/scaffoldSlice";
import { Input } from "../ui/Input";
import { HeightSelector } from "./HeightSelector";
import { WeeklyHireSlider } from "./WeeklyHireSlider";
import { PriceDisplay } from "./PriceDisplay";
import { ContactForm } from "./ContactForm";

export const QuoteCalculator = () => {
  const dispatch = useDispatch();
  const linearMetres = useSelector(
    (state) => state.scaffold.drawing.linearMetres
  );

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-900 mb-2">
        Your Instant Scaffold Estimate
      </h3>
      <p className="text-gray-600 mb-6">
        Answer 3 quick questions below and view your price range instantly
      </p>

      <div className="space-y-6">
        {/* Linear Metres Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Linear Metres (LM)
          </label>
          <Input
            type="number"
            value={linearMetres || ""}
            onChange={(e) =>
              dispatch(setLinearMetres(parseFloat(e.target.value) || 0))
            }
            placeholder="Draw on map or enter manually"
            min="0"
            step="0.1"
          />
          {/* <p className="text-xs text-gray-500 mt-1">
            Automatically filled when you draw on the map
          </p> */}
        </div>

        {/* Height Selector */}
        <HeightSelector />

        {/* Weekly Hire */}
        <WeeklyHireSlider />

        {/* Price Display - SHOWS BEFORE BUTTON */}
        <PriceDisplay />

        {/* Contact Form - Button is inside this */}
        <ContactForm />
      </div>
    </div>
  );
};
