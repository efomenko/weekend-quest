import type { ReactNode } from "react";
import { appConfig } from "@/config/app";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
        <div className="container-app flex h-14 items-center">
          <span className="font-display text-lg font-bold tracking-tight">{appConfig.name}</span>
        </div>
      </header>
      <main className="container-app flex-1 py-6 md:py-10">{children}</main>
      <footer className="border-t border-border">
        <div className="container-app py-4 text-xs text-muted-foreground">© {appConfig.name}</div>
      </footer>
    </div>
  );
}
