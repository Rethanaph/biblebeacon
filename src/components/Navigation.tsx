import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, Book, BookOpen, Heart, Search, Settings, Video, LogOut, User as UserIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Book, label: "Bible", path: "/bible" },
  { icon: BookOpen, label: "Plans", path: "/reading-plans" },
  { icon: Heart, label: "Journal", path: "/prayer-journal" },
  { icon: Video, label: "Sermons", path: "/sermons" },
  { icon: Search, label: "Search", path: "/search" },
];

export const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/login");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full gradient-divine flex items-center justify-center shadow-glow transition-transform duration-300 group-hover:scale-110">
              <Book className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              BibleBeacon
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-glow"
                      : "hover:bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {user ? (
              <>
                <Link
                  to="/profile"
                  className={cn(
                    "flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300",
                    location.pathname === "/profile"
                      ? "bg-primary text-primary-foreground shadow-glow"
                      : "bg-muted hover:bg-primary hover:text-primary-foreground"
                  )}
                >
                  <UserIcon className="h-4 w-4" />
                </Link>
                <Link
                  to="/settings"
                  className={cn(
                    "flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300",
                    location.pathname === "/settings"
                      ? "bg-primary text-primary-foreground shadow-glow"
                      : "bg-muted hover:bg-primary hover:text-primary-foreground"
                  )}
                >
                  <Settings className="h-4 w-4" />
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleSignOut}
                  className="rounded-full"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t shadow-soft">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex items-center py-2 px-2 min-w-max gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all duration-300 whitespace-nowrap",
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-xs">{item.label}</span>
                  </Link>
                );
              })}
              <Link
                to="/settings"
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all duration-300 whitespace-nowrap",
                  location.pathname === "/settings"
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                <Settings className="h-5 w-5" />
                <span className="text-xs">Settings</span>
              </Link>
              {user && (
                <Link
                  to="/profile"
                  className={cn(
                    "flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all duration-300 whitespace-nowrap",
                    location.pathname === "/profile"
                      ? "text-primary"
                      : "text-muted-foreground"
                  )}
                >
                  <UserIcon className="h-5 w-5" />
                  <span className="text-xs">Profile</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
