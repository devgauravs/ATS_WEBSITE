import { configureStore } from "@reduxjs/toolkit";
import { uiInitialState, uiReducer } from "@/store/slices/uiSlice";
import { appInitialState, appReducer } from "@/store/slices/appSlice";

export function makeStore() {
  return configureStore({
    reducer: {
      ui: uiReducer,
      app: appReducer,
    },
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

/**
 * Deterministic read-only store used during Next.js 16 static prerendering.
 * Avoids Redux's internal Math.random() INIT probe action on the server while
 * matching the client store's exact initialState for zero-mismatch hydration.
 */
export function makeServerSnapshotStore(): AppStore {
  const initialState: RootState = {
    ui: uiInitialState,
    app: appInitialState,
  };

  return {
    getState: () => initialState,
    subscribe: () => () => {},
    dispatch: ((action: unknown) => action) as AppDispatch,
    replaceReducer: () => {},
    [Symbol.observable]: () => ({
      subscribe: () => ({ unsubscribe: () => {} }),
      [Symbol.observable]() {
        return this;
      },
    }),
  } as unknown as AppStore;
}
