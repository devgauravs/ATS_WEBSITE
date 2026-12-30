"use client";

import type { ReactNode } from "react";
import { QueryProvider } from "@/components/common/QueryProvider";
import { Toast } from "@/components/shared";
import { StoreProvider } from "@/store/provider";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <StoreProvider>
      <QueryProvider>
        {children}
        <Toast />
      </QueryProvider>
    </StoreProvider>
  );
}
