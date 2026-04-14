import { configureStore } from "@reduxjs/toolkit";
import apiReducer from "../features/api/ApiSlice";

export const store = configureStore({
  reducer: {
    api: apiReducer,
  },
});