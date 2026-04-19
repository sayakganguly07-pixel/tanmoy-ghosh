import { BottomNav } from "./BottomNav";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top App Bar */}
      <header className="sticky top-0 z-40 bg-primary border-b border-primary/80 shadow-md">
        <div className="flex items-center justify-between px-4 h-14 max-w-lg mx-auto w-full">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0">
              <span className="text-accent-foreground font-display font-bold text-sm">
                TG
              </span>
            </div>
            <span className="font-display font-bold text-primary-foreground tracking-wide text-base uppercase">
              Tanmoy Ghosh
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-primary-foreground/60 text-xs font-body">
              MLA · Serampore
            </span>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1 pb-20 max-w-lg mx-auto w-full overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      <BottomNav />

      {/* Footer */}
      <footer className="bg-primary/5 border-t border-border pb-20 px-4 py-3 max-w-lg mx-auto w-full">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
