/* eslint-disable no-unused-vars */
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  drawing: {
    points: [],
    linearMetres: 0,
    isDrawing: false,
  },
  quote: {
    height: 3.5,
    weeklyHire: 2,
    sqm: 0,
    minPrice: 0,
    maxPrice: 0,
    gstInclusive: 0,
    baseTotal: 0,
    ratePerSqm: 0,
    labour: 0,
    totalWeeklyHire: 0,
    transport: 0,
    dailyRate: 0,
  },
  customer: {
    name: "",
    email: "",
    phone: "",
    address: "",
  },
  submitted: false,
};

const scaffoldSlice = createSlice({
  name: "scaffold",
  initialState,
  reducers: {
    setDrawingMode: (state, action) => {
      state.drawing.isDrawing = action.payload;
    },
    addPoint: (state, action) => {
      state.drawing.points.push(action.payload);
    },
    removeLastPoint: (state) => {
      state.drawing.points.pop();
    },
    clearPoints: (state) => {
      state.drawing.points = [];
      state.drawing.linearMetres = 0;
      state.drawing.isDrawing = false;
    },
    setLinearMetres: (state, action) => {
      state.drawing.linearMetres = action.payload;
    },
    setHeight: (state, action) => {
      state.quote.height = action.payload;
    },
    setWeeklyHire: (state, action) => {
      state.quote.weeklyHire = action.payload;
    },
    updateQuote: (state, action) => {
      state.quote = { ...state.quote, ...action.payload };
    },
    updateCustomer: (state, action) => {
      state.customer = { ...state.customer, ...action.payload };
    },
    setAddress: (state, action) => {
      state.customer.address = action.payload;
    },
    submitQuote: (state) => {
      state.submitted = true;
      // In real implementation, this would trigger an API call
      console.log("Quote Submitted:", {
        customer: state.customer,
        drawing: {
          linearMetres: state.drawing.linearMetres,
          points: state.drawing.points.length,
        },
        quote: state.quote,
      });
    },
    resetForm: (state) => {
      return initialState;
    },
  },
});

export const {
  setDrawingMode,
  addPoint,
  removeLastPoint,
  clearPoints,
  setLinearMetres,
  setHeight,
  setWeeklyHire,
  updateQuote,
  updateCustomer,
  setAddress,
  submitQuote,
  resetForm,
} = scaffoldSlice.actions;

export default scaffoldSlice.reducer;

// Selectors
export const selectDrawing = (state) => state.scaffold.drawing;
export const selectQuote = (state) => state.scaffold.quote;
export const selectCustomer = (state) => state.scaffold.customer;
export const selectSubmitted = (state) => state.scaffold.submitted;
