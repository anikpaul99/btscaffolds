import { configureStore } from "@reduxjs/toolkit";
import scaffoldReducer from "../features/scaffold/scaffoldSlice";

export const store = configureStore({
  reducer: {
    scaffold: scaffoldReducer,
  },
});
