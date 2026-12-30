"use client";

import { useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { makeServerSnapshotStore, makeStore, type AppStore } from "@/store";

interface StoreProviderProps {
  children: ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
  const [store] = useState<AppStore>(() =>
    typeof window === "undefined" ? makeServerSnapshotStore() : makeStore()
  );

  return <Provider store={store}>{children}</Provider>;
}
