import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface UiState {
  isMobileMenuOpen: boolean;
  isServicesDropdownOpen: boolean;
  isQuoteModalOpen: boolean;
  activeToast: {
    message: string;
    type: "success" | "error" | "info";
  } | null;
}

export const uiInitialState: UiState = {
  isMobileMenuOpen: false,
  isServicesDropdownOpen: false,
  isQuoteModalOpen: false,
  activeToast: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState: uiInitialState,
  reducers: {
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.isMobileMenuOpen = action.payload;
    },
    toggleMobileMenu(state) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    setServicesDropdownOpen(state, action: PayloadAction<boolean>) {
      state.isServicesDropdownOpen = action.payload;
    },
    setQuoteModalOpen(state, action: PayloadAction<boolean>) {
      state.isQuoteModalOpen = action.payload;
    },
    closeTransientMenus(state) {
      state.isMobileMenuOpen = false;
      state.isServicesDropdownOpen = false;
    },
    showToast(
      state,
      action: PayloadAction<{
        message: string;
        type?: "success" | "error" | "info";
      }>
    ) {
      state.activeToast = {
        message: action.payload.message,
        type: action.payload.type ?? "info",
      };
    },
    clearToast(state) {
      state.activeToast = null;
    },
  },
});

export const {
  setMobileMenuOpen,
  toggleMobileMenu,
  setServicesDropdownOpen,
  setQuoteModalOpen,
  closeTransientMenus,
  showToast,
  clearToast,
} = uiSlice.actions;

export const uiReducer = uiSlice.reducer;
