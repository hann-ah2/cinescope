import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Clapperboard,
  Heart,
  Home,
  LogIn,
  LogOut,
  Menu,
  Search,
  User,
  UserPlus,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { useFavorites } from "@/context/FavoritesContext";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/favorites", label: "Favorites", icon: Heart },
] as const;

export function Navbar() {
  const { count } = useFavorites();
  const { user, isAuthenticated, logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setMobileOpen(false);
    navigate({ to: "/" });
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2"
          aria-label="CineScope home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-primary to-[oklch(0.78_0.16_64)] text-primary-foreground">
            <Clapperboard className="h-5 w-5" />
          </span>

          <span className="font-display text-lg font-bold tracking-tight">
            Cine<span className="text-primary">Scope</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 sm:flex">
          {navItems.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              activeProps={{
                className: "bg-secondary text-foreground",
              }}
              inactiveProps={{
                className:
                  "text-muted-foreground hover:text-foreground",
              }}
              className="relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors"
            >
              <Icon className="h-4 w-4" />

              {label}

              {label === "Favorites" && count > 0 && (
                <span className="ml-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">
                  {count}
                </span>
              )}
            </Link>
          ))}

          <button
            type="button"
            onClick={() =>
              navigate({
                to: "/search",
                search: { q: "" },
              })
            }
            aria-label="Search"
            className="ml-1 grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <Search className="h-4 w-4" />
          </button>

          {isAuthenticated && user ? (
            <>
              <div className="ml-2 flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm">
                <User className="h-4 w-4 text-primary" />
                <span className="max-w-28 truncate font-medium">
                  {user.name}
                </span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="ml-2 flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>

              <Link
                to="/register"
                className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <UserPlus className="h-4 w-4" />
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-full text-foreground sm:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile navigation */}
      {mobileOpen && (
        <div className="border-t border-border/60 bg-background sm:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {isAuthenticated && user && (
              <div className="mb-2 flex items-center gap-3 rounded-lg bg-secondary px-4 py-3">
                <User className="h-5 w-5 text-primary" />

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">
                    {user.name}
                  </p>

                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </div>
            )}

            {navItems.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                activeOptions={{ exact: to === "/" }}
                onClick={() => setMobileOpen(false)}
                activeProps={{
                  className: "bg-secondary text-foreground",
                }}
                inactiveProps={{
                  className: "text-muted-foreground",
                }}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium",
                )}
              >
                <Icon className="h-4 w-4" />

                {label}

                {label === "Favorites" && count > 0 && (
                  <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">
                    {count}
                  </span>
                )}
              </Link>
            ))}

            <Link
              to="/search"
              search={{ q: "" }}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground"
            >
              <Search className="h-4 w-4" />
              Search
            </Link>

            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium text-destructive"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground"
                >
                  <LogIn className="h-4 w-4" />
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
                >
                  <UserPlus className="h-4 w-4" />
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}