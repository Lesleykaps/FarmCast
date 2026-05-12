import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  CloudSun,
  AlertTriangle,
  Sprout,
  Settings,
  X,
  LogOut,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useFarmer } from "@/context/FarmerContext";

interface DashboardSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const navItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "weather", label: "Weather", icon: CloudSun },
  { id: "alerts", label: "Alerts", icon: AlertTriangle },
  { id: "farm", label: "My Farm", icon: Sprout },
  { id: "settings", label: "Settings", icon: Settings },
];

const DashboardSidebar = ({
  activeTab,
  onTabChange,
  isOpen = true,
  onClose,
}: DashboardSidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const { farmer, clearProfile } = useFarmer();
  const navigate = useNavigate();

  const handleTabChange = (tabId: string) => {
    onTabChange(tabId);
    onClose?.();
  };

  const handleLogout = () => {
    clearProfile();
    navigate("/");
  };

  const initials = farmer?.fullName
    ? farmer.fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "FC";

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-30 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen border-r border-border bg-card transition-all duration-200",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0",
          collapsed ? "md:w-16" : "md:w-60",
          "w-60"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-14 items-center justify-between px-4 border-b border-border">
            <Link to="/" className="flex items-center gap-2 min-w-0">
              {!collapsed && (
                <span className="font-serif text-lg text-foreground tracking-tight truncate">
                  FarmCast
                </span>
              )}
              {collapsed && (
                <span className="font-serif text-lg text-foreground tracking-tight">
                  F
                </span>
              )}
            </Link>

            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 md:hidden text-muted-foreground"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hidden md:flex text-muted-foreground hover:text-foreground"
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? (
                <ChevronsRight className="h-4 w-4" />
              ) : (
                <ChevronsLeft className="h-4 w-4" />
              )}
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-3 px-2 space-y-0.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-150",
                  activeTab === item.id
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                )}
                title={collapsed ? item.label : undefined}
              >
                <item.icon className="h-4 w-4 flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </button>
            ))}
          </nav>

          {/* User section at bottom */}
          <div className="border-t border-border p-3">
            <div
              className={cn(
                "flex items-center gap-3",
                collapsed ? "justify-center" : ""
              )}
            >
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-xs font-medium text-foreground flex-shrink-0">
                {initials}
              </div>
              {!collapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {farmer?.fullName || "Farmer"}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {farmer?.email || ""}
                  </p>
                </div>
              )}
              {!collapsed && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground hover:text-foreground flex-shrink-0"
                  onClick={handleLogout}
                  title="Log out"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
