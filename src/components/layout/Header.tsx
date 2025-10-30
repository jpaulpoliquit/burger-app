import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ui/theme-toggle";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showProfile?: boolean;
}

export function Header({ title = "Foodgo", showBack = false, showProfile = true }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="bg-white px-5 pt-7 dark:bg-gray-900">
      <div className="flex items-start justify-between">
        {showBack ? (
          <button
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <ArrowLeft className="h-6 w-6 dark:text-gray-200" />
          </button>
        ) : (
          <div>
            <h1 className="font-lobster text-[45px] leading-[1.35] text-[#3c2f2f] dark:text-gray-100">{title}</h1>
            <p className="font-poppins text-[18px] font-medium text-[#6a6a6a] dark:text-gray-400">
              Order your favourite food!
            </p>
          </div>
        )}

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {showProfile && !showBack && (
            <div className="flex h-[60px] w-[60px] items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-orange-300 to-orange-400">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                alt="Profile" 
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

