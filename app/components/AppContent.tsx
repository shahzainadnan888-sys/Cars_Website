"use client";

import React from "react";
import { useSidebar } from "../context/SidebarContext";
import { Footer } from "./Footer";

export function AppContent({ children }: { children: React.ReactNode }) {
  const { visible } = useSidebar();

  return (
    <div className={`flex-1 flex flex-col min-w-0 ${visible ? "lg:ml-64" : ""}`}>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
