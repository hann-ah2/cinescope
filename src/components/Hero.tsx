import heroBackdrop from "@/assets/hero-backdrop.jpg";
import { SearchBar } from "./SearchBar";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={heroBackdrop}
        alt=""
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

      <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-4 py-24 sm:px-6">
        <div className="max-w-2xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            CineScope
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] text-foreground text-balance sm:text-6xl">
            Discover your next <span className="text-primary">favorite film</span>.
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Explore trending, popular and top-rated movies. Search the catalog and build a
            personal watchlist — all in one beautifully crafted experience.
          </p>
          <div className="mt-8 max-w-lg">
            <SearchBar />
          </div>
        </div>
      </div>
    </section>
  );
}
