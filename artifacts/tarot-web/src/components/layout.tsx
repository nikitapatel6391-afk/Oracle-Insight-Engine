import { type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Library, Sparkles, User, Menu, TreePine, Wand2, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Card Library", icon: Library },
    { href: "/reading", label: "Spread Reading", icon: Sparkles },
    { href: "/transformation", label: "Transformation", icon: TreePine },
    { href: "/tarot", label: "Classic Tarot", icon: Wand2 },
    { href: "/reports", label: "Reports", icon: FileText },
    { href: "/account", label: "Profile", icon: User },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-card border-r border-border text-card-foreground p-4">
      <div className="mb-8 px-4 flex flex-col gap-2">
        <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(212,168,67,0.2)]">
          <Sparkles className="w-6 h-6 text-primary" />
        </div>
        <h1 className="font-serif text-xl text-primary font-bold tracking-wider">Archetype</h1>
        <h2 className="font-serif text-sm text-muted-foreground tracking-widest uppercase">& Shadow Oracle</h2>
      </div>

      <nav className="flex-1 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                data-testid={`nav-${item.label.toLowerCase().replace(" ", "-")}`}
                className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all cursor-pointer ${
                  isActive
                    ? "bg-secondary text-primary font-medium"
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>
      
      <div className="mt-auto pt-4 border-t border-border">
        <div className="px-4 py-2 text-xs text-muted-foreground font-serif tracking-widest uppercase text-center opacity-50">
          Professional Workspace
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex w-full bg-background selection:bg-primary/30">
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-64 h-screen fixed inset-y-0 left-0 z-50">
        <SidebarContent />
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 inset-x-0 h-16 border-b border-border bg-card/80 backdrop-blur-md z-40 flex items-center justify-between px-4">
        <div className="flex items-center gap-2 font-serif text-primary font-bold">
          <Sparkles className="w-5 h-5" />
          <span>Oracle</span>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" data-testid="btn-mobile-menu">
              <Menu className="w-6 h-6 text-foreground" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64 border-r-border">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:pl-64 pt-16 md:pt-0">
        <div className="max-w-5xl mx-auto p-4 md:p-8 animate-in fade-in duration-500">
          {children}
        </div>
      </main>
    </div>
  );
}
