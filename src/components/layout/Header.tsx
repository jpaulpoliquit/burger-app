import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showProfile?: boolean;
}

export function Header({ title = "Foodgo", showBack = false, showProfile = true }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="bg-white px-5 pt-7">
      <div className="flex items-start justify-between">
        {showBack ? (
          <button
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-gray-100"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
        ) : (
          <div>
            <h1 className="font-lobster text-[45px] leading-[1.35] text-[#3c2f2f]">{title}</h1>
            <p className="font-poppins text-[18px] font-medium text-[#6a6a6a]">
              Order your favourite food!
            </p>
          </div>
        )}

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
    </header>
  );
}

