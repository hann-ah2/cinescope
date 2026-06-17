import { Clapperboard } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 text-center sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-[oklch(0.78_0.16_64)] text-primary-foreground">
            <Clapperboard className="h-4 w-4" />
          </span>
          <span className="font-display text-base font-bold">
            Cine<span className="text-primary">Scope</span>
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          A portfolio project &middot; Built with React, TypeScript &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
