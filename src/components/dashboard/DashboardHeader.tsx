import { Button } from "@/components/ui/button";
import { Menu, MapPin } from "lucide-react";
import { useFarmer } from "@/context/FarmerContext";

interface DashboardHeaderProps {
  onMenuClick?: () => void;
}

const DashboardHeader = ({ onMenuClick }: DashboardHeaderProps) => {
  const { farmer } = useFarmer();

  const displayName = farmer?.fullName?.split(" ")[0] || "Farmer";
  const location =
    farmer?.location?.district && farmer?.location?.province
      ? `${farmer.location.district}, ${farmer.location.province}`
      : null;

  return (
    <header className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="flex items-center justify-between h-14 px-4 md:px-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-8 w-8 text-muted-foreground"
            onClick={onMenuClick}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div>
            <h1 className="text-sm font-medium text-foreground">
              Welcome back, {displayName}
            </h1>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {location && (
            <div className="hidden sm:flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              <span>{location}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
