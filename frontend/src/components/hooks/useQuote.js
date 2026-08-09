import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setHeight,
  setWeeklyHire,
  setLinearMetres,
  updateQuote,
  updateCustomer,
  submitQuote as submitQuoteAction,
  resetForm as resetFormAction,
} from "../features/scaffold/scaffoldSlice";
import { calculateQuote } from "../utils/priceCalculator";

export const useQuote = () => {
  const dispatch = useDispatch();

  const linearMetres = useSelector(
    (state) => state.scaffold.drawing.linearMetres
  );
  const quote = useSelector((state) => state.scaffold.quote);
  const customer = useSelector((state) => state.scaffold.customer);
  const submitted = useSelector((state) => state.scaffold.submitted);

  // Auto-calculate quote when inputs change
  useEffect(() => {
    if (linearMetres > 0) {
      const calculatedQuote = calculateQuote(
        linearMetres,
        quote.height,
        quote.weeklyHire
      );
      dispatch(updateQuote(calculatedQuote));
    }
  }, [linearMetres, quote.height, quote.weeklyHire, dispatch]);

  const updateHeight = useCallback(
    (height) => {
      dispatch(setHeight(height));
    },
    [dispatch]
  );

  const updateWeeklyHire = useCallback(
    (weeks) => {
      dispatch(setWeeklyHire(weeks));
    },
    [dispatch]
  );

  const updateLinearMetres = useCallback(
    (metres) => {
      dispatch(setLinearMetres(metres));
    },
    [dispatch]
  );

  const updateCustomerInfo = useCallback(
    (info) => {
      dispatch(updateCustomer(info));
    },
    [dispatch]
  );

  const submitQuote = useCallback(() => {
    // Validation
    if (!customer.name || !customer.email || !customer.phone) {
      return {
        success: false,
        error: "Please fill in all contact details",
      };
    }

    if (linearMetres === 0) {
      return {
        success: false,
        error: "Please draw your building perimeter on the map",
      };
    }

    // In real implementation, this would make an API call
    dispatch(submitQuoteAction());

    return {
      success: true,
      data: {
        customer,
        quote,
        linearMetres,
      },
    };
  }, [dispatch, customer, quote, linearMetres]);

  const resetForm = useCallback(() => {
    dispatch(resetFormAction());
  }, [dispatch]);

  const getQuoteSummary = useCallback(() => {
    if (linearMetres === 0) return null;

    return {
      linearMetres,
      height: quote.height,
      weeklyHire: quote.weeklyHire,
      sqm: quote.sqm,
      priceRange: `$${quote.minPrice?.toLocaleString()} - $${quote.maxPrice?.toLocaleString()}`,
      gstInclusive: `$${quote.gstInclusive?.toLocaleString()}`,
      dailyRate: `$${quote.dailyRate?.toLocaleString()}`,
      breakdown: {
        ratePerSqm: `$${quote.ratePerSqm}`,
        labour: `$${quote.labour?.toLocaleString()}`,
        weeklyHire: `$${quote.totalWeeklyHire?.toLocaleString()}`,
        transport: `$${quote.transport?.toLocaleString()}`,
      },
    };
  }, [linearMetres, quote]);

  return {
    // State
    quote,
    customer,
    submitted,
    linearMetres,

    // Actions
    updateHeight,
    updateWeeklyHire,
    updateLinearMetres,
    updateCustomerInfo,
    submitQuote,
    resetForm,

    // Computed
    getQuoteSummary,
    isQuoteReady: linearMetres > 0,
    isFormValid:
      customer.name && customer.email && customer.phone && linearMetres > 0,
  };
};
