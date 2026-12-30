import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface AppState {
  activeServiceTab: string;
  activeTestimonialSlide: number;
  selectedPortfolioFilter: string;
}

export const appInitialState: AppState = {
  activeServiceTab: "web-development",
  activeTestimonialSlide: 0,
  selectedPortfolioFilter: "all",
};

const appSlice = createSlice({
  name: "app",
  initialState: appInitialState,
  reducers: {
    setActiveServiceTab(state, action: PayloadAction<string>) {
      state.activeServiceTab = action.payload;
    },
    setActiveTestimonialSlide(state, action: PayloadAction<number>) {
      state.activeTestimonialSlide = action.payload;
    },
    setPortfolioFilter(state, action: PayloadAction<string>) {
      state.selectedPortfolioFilter = action.payload;
    },
  },
});

export const {
  setActiveServiceTab,
  setActiveTestimonialSlide,
  setPortfolioFilter,
} = appSlice.actions;

export const appReducer = appSlice.reducer;
