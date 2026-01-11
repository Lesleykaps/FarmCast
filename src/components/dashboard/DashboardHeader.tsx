import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Bell, ChevronDown, Settings, User, LogOut, MapPin, Menu } from "lucide-react";
import { useFarmer } from "@/context/FarmerContext";
import { useNavigate } from "react-router-dom";

interface DashboardHeaderProps {
    onMenuClick?: () => void;
}

const DashboardHeader = ({ onMenuClick }: DashboardHeaderProps) => {
    const { farmer, clearProfile } = useFarmer();
    const navigate = useNavigate();

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    const handleLogout = () => {
        clearProfile();
        navigate("/");
    };

    const displayName = farmer?.fullName || "Farmer";
    const initials = farmer ? getInitials(farmer.fullName) : "FC";
    const farmingTypeLabel =
        farmer?.farmingType === "both"
            ? "Mixed Farming"
            : farmer?.farmingType === "crops"
                ? "Crop Farmer"
                : farmer?.farmingType === "livestock"
                    ? "Livestock Farmer"
                    : "Farmer";

    return (
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="flex items-center justify-between h-16 px-4 md:px-6">
                {/* Left Side - Menu button (mobile) + Title */}
                <div className="flex items-center gap-3">
                    {/* Mobile Menu Button */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={onMenuClick}
                    >
                        <Menu className="h-5 w-5" />
                    </Button>

                    {/* Page Title */}
                    <div>
                        <h1 className="text-lg md:text-xl font-semibold text-foreground">Dashboard</h1>
                        <p className="text-xs md:text-sm text-muted-foreground hidden sm:block">
                            Welcome back, {displayName.split(" ")[0]}!
                        </p>
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-2 md:gap-4">
                    {/* Location Badge */}
                    {farmer?.location && (
                        <Badge variant="outline" className="hidden lg:flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {farmer.location.district}, {farmer.location.province}
                        </Badge>
                    )}

                    {/* Notifications */}
                    <Button variant="ghost" size="icon" className="relative">
                        <Bell className="h-5 w-5" />
                        <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                            2
                        </Badge>
                    </Button>

                    {/* User Menu */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="flex items-center gap-2 px-2">
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                                        {initials}
                                    </AvatarFallback>
                                </Avatar>
                                <span className="hidden md:inline-block font-medium max-w-[100px] truncate">
                                    {displayName}
                                </span>
                                <ChevronDown className="h-4 w-4 hidden md:inline-block" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuLabel>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-medium">{displayName}</p>
                                    <p className="text-xs text-muted-foreground">{farmingTypeLabel}</p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <User className="mr-2 h-4 w-4" />
                                <span>Profile</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Settings className="mr-2 h-4 w-4" />
                                <span>Settings</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>Log out</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
};

export default DashboardHeader;
