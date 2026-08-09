import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Calculator, Info, MapPin } from "lucide-react";
import { updateQuote } from "../features/scaffold/scaffoldSlice";
import { calculateQuote } from "../utils/priceCalculator";

export const PriceDisplay = () => {
  const dispatch = useDispatch();
  const linearMetres = useSelector(
    (state) => state.scaffold.drawing.linearMetres
  );
  const { height, weeklyHire, minPrice, maxPrice } = useSelector(
    (state) => state.scaffold.quote
  );

  useEffect(() => {
    if (linearMetres > 0 && height > 0) {
      const quote = calculateQuote(linearMetres, height, weeklyHire);
      dispatch(updateQuote(quote));
    }
  }, [linearMetres, height, weeklyHire, dispatch]);

  if (linearMetres === 0 || height === 0) return null;

  return (
    <div className="bg-orange-50 border-2 border-orange-500 rounded-lg p-4">
      <div className="flex items-start gap-2 mb-2">
        <Calculator className="w-5 h-5 text-orange-600 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm text-gray-600 mb-1">Your Estimated Quote:</p>
          <p className="text-2xl font-bold text-gray-900">
            ${minPrice?.toLocaleString()} - ${maxPrice?.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            GST Inclusive • Direction + Dismantle Included
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg p-3 mt-3 space-y-2">
        <div className="flex items-start gap-2 text-xs text-gray-700">
          <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-orange-500" />
          <div>
            <p className="font-medium mb-1">About This Range:</p>
            <p className="text-gray-600">
              This is an estimated price range (±25%). We'll contact you for a
              site visit to provide an exact quote based on access, location,
              and site requirements.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-600 pt-2 border-t">
          <MapPin className="w-4 h-4 text-orange-500" />
          <span>Service area: Queensland, Australia</span>
        </div>
      </div>
    </div>
  );
};
