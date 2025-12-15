import { User, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

interface HeaderProps {
  variant?: "checkered" | "image";
  backgroundImage?: string;
}

export const Header = ({ variant = "checkered", backgroundImage }: HeaderProps) => {
  const location = useLocation();
  const bgClass = variant === "checkered" 
    ? "checkered-bg" 
    : `bg-cover bg-center relative before:absolute before:inset-0 before:bg-primary/40`;

  return (
    <header 
      key={location.pathname}
      className={`${bgClass} px-6 py-4 flex items-center justify-between relative z-[100]`}
      style={{
        ...(variant === "image" && backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}),
        pointerEvents: 'auto'
      }}
    >
      <Link to="/profile" className="flex items-center gap-3 relative z-[101] pointer-events-auto">
        <User className="w-8 h-8 text-primary-foreground" />
        <span className="text-primary-foreground font-medium">User</span>
      </Link>
      
      <div className="flex items-center gap-4 relative z-[101] pointer-events-auto">
        <Link to="/home" className="pointer-events-auto">
          <Button variant="outline" className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 rounded-full px-6 pointer-events-auto">
            Home
          </Button>
        </Link>
        <Link to="/post" className="pointer-events-auto">
          <Button variant="outline" className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 rounded-full px-6 pointer-events-auto">
            Share a Recipe
          </Button>
        </Link>
        <Link to="/find" className="pointer-events-auto">
          <Button variant="outline" className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 rounded-full px-6 pointer-events-auto">
            Find a Recipe
          </Button>
        </Link>
        <Link to="/settings" className="pointer-events-auto">
          <Settings className="w-6 h-6 text-primary-foreground cursor-pointer hover:opacity-80 transition-opacity pointer-events-auto" />
        </Link>
      </div>
    </header>
  );
};
