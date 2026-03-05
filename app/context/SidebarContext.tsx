"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

const SidebarContext = createContext<{
  visible: boolean;
  toggle: () => void;
} | undefined>(undefined);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(true);

  const toggle = useCallback(() => setVisible((v) => !v), []);

  return (
    <SidebarContext.Provider value={{ visible, toggle }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used within SidebarProvider");
  return ctx;
}
