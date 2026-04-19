import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Briefcase, Calendar, Grid3x3, Home, MapPin } from "lucide-react";

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  ocid: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "About", path: "/", icon: Home, ocid: "nav.about" },
  { label: "Works", path: "/works", icon: Briefcase, ocid: "nav.works" },
  { label: "Map", path: "/map", icon: MapPin, ocid: "nav.map" },
  { label: "Events", path: "/events", icon: Calendar, ocid: "nav.events" },
  { label: "More", path: "/more", icon: Grid3x3, ocid: "nav.more" },
];

export function BottomNav() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-primary border-t border-primary/80 safe-area-pb"
      data-ocid="bottom_nav"
    >
      <div className="flex items-stretch h-16 max-w-lg mx-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            currentPath === item.path ||
            (item.path !== "/" && currentPath.startsWith(item.path));
          return (
            <Link
              key={item.path}
              to={item.path}
              data-ocid={item.ocid}
              className={cn(
                "flex-1 flex flex-col items-center justify-center gap-0.5 px-1 transition-smooth",
                isActive
                  ? "text-accent"
                  : "text-primary-foreground/70 hover:text-primary-foreground",
              )}
            >
              <Icon
                size={22}
                className={cn(
                  isActive && "drop-shadow-[0_0_4px_oklch(0.68_0.18_70/0.6)]",
                )}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
              <span className="text-[10px] font-display font-semibold tracking-wide">
                {item.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-accent" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
