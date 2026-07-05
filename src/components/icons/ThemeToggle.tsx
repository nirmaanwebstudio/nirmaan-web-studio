"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "../ui/button";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="h-11 w-11 rounded-full cursor-pointer flex items-center justify-center border border-border bg-background hover:bg-muted text-foreground transition-all duration-200 active:scale-95 group"
    >
      <Moon className="absolute h-5 w-5 rotate-0 scale-100 transition-all group-hover:scale-110 dark:rotate-90 dark:scale-0" />
      <Sun className="h-5 w-5 rotate-90 scale-0 transition-all group-hover:scale-110 dark:rotate-0 dark:scale-100" />
    </Button>
  );
}
