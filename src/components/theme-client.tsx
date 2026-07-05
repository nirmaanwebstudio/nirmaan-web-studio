"use client";

import React from "react";
import { ThemeProvider } from "@/components/theme-provider";

export default function ThemeClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      enableColorScheme={false}
    >
      {children}
    </ThemeProvider>
  );
}
