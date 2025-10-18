import { Home, User, Heart, MessageCircle, Plus } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, path: "/", label: "Home" },
    { icon: User, path: "/profile", label: "Profile" },
    { icon: MessageCircle, path: "/support", label: "Support" },
    { icon: Heart, path: "/favorites", label: "Favorites" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-md">
        {/* Floating Action Button */}
        <div className="relative flex justify-center">
          <button 
            onClick={() => navigate("/customize/1")}
            className="absolute -top-9 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#ef2a39] shadow-[0px_10px_25px_rgba(239,42,57,0.4)] transition-transform hover:scale-105 active:scale-95"
          >
            <Plus className="h-8 w-8 text-white" strokeWidth={3} />
          </button>
        </div>

        {/* Bottom Nav Bar */}
        <div className="relative flex h-[90px] items-center justify-around bg-[#ef2a39] px-6 pt-5 rounded-t-[40px] shadow-[0px_-4px_20px_rgba(0,0,0,0.1)]">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={cn(
                  "relative flex flex-col items-center transition-colors",
                  index === 2 && "ml-20" // Add space for FAB
                )}
              >
                <Icon 
                  className={cn(
                    "h-6 w-6",
                    isActive ? "text-white" : "text-white/60"
                  )} 
                  fill={isActive && item.path === "/" ? "white" : "none"}
                />
                {isActive && (
                  <div className="absolute -bottom-3 h-1 w-1 rounded-full bg-white" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

