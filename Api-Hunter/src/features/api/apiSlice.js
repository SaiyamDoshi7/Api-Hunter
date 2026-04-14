import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchApiData = createAsyncThunk(
  "api/fetchApiData",
  async ({ url, method, body }) => {
    const options = {
      method,
      headers: { "Content-Type": "application/json" },
    };

    if (method === "POST") {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    const data = await response.json();

    return { data, status: response.status };
  }
);

export const axiosApiData = createAsyncThunk(
  "api/axiosApiData",
  async ({ url, method, body }) => {
    let response;

    if (method === "GET") {
      response = await axios.get(url);
    } else {
      response = await axios.post(url, body);
    }

    return { data: response.data, status: response.status };
  }
);

const apiSlice = createSlice({
  name: "api",
  initialState: {
    loading: false,
    data: null,
    error: null,
    status: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchApiData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApiData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
      })
      .addCase(fetchApiData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(axiosApiData.pending, (state) => {
        state.loading = true;
      })
      .addCase(axiosApiData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
      })
      .addCase(axiosApiData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default apiSlice.reducer;