import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  weatherdata: [],
  loading: false,
  error: null,
  id: Date.now(),
};

// fetch weather data from weather service api
export const fetchweatherData = createAsyncThunk(
  "weather/fetchWeatherDaa",
  async (cityName) => {
    const apiKey = "ca72a682ad8f9a86ce8c3900e7bd3556";
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`
    );
    const data = await response.json();
    return data;
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    clearWeatherData: (state) => {
      state.weatherdata = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchweatherData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchweatherData.fulfilled, (state, action) => {
        state.loading = false;
        state.weatherdata.push(action.payload);
      })
      .addCase(fetchweatherData.rejected, (state, action) => {
        (state.loading = false), (state.error = action.error.message);
      });
  },
});

export const { clearWeatherData } = weatherSlice.actions;
export default weatherSlice.reducer;
