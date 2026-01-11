import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Cloud,
    Leaf,
    LayoutDashboard,
    CloudSun,
    Bell,
    Sprout,
    Settings,
    ChevronLeft,
    ChevronRight,
    X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardSidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
    isOpen?: boolean;
    onClose?: () => void;
}

const DashboardSidebar = ({ activeTab, onTabChange, isOpen = true, onClose }: DashboardSidebarProps) => {
    const [collapsed, setCollapsed] = useState(false);

    const navItems = [
        { id: "overview", label: "Overview", icon: LayoutDashboard },
        { id: "weather", label: "Weather", icon: CloudSun },
        { id: "alerts", label: "Alerts", icon: Bell },
        { id: "farm", label: "My Farm", icon: Sprout },
        { id: "settings", label: "Settings", icon: Settings },
    ];

    const handleTabChange = (tabId: string) => {
        onTabChange(tabId);
        // Close sidebar on mobile when tab is selected
        if (onClose) {
            onClose();
        }
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={cn(
                    "fixed left-0 top-0 z-40 h-screen border-r border-sidebar-border bg-sidebar transition-all duration-300",
                    // Mobile: slide in/out
                    isOpen ? "translate-x-0" : "-translate-x-full",
                    // Desktop: always visible
                    "md:translate-x-0",
                    // Width based on collapsed state (desktop only)
                    collapsed ? "md:w-16" : "md:w-64",
                    // Mobile width
                    "w-64"
                )}
            >
                <div className="flex h-full flex-col">
                    {/* Logo */}
                    <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-sidebar-primary">
                                <Cloud className="w-5 h-5 text-sidebar-primary-foreground" />
                                <Leaf className="w-4 h-4 text-sidebar-primary-foreground -ml-1" />
                            </div>
                            {!collapsed && (
                                <span className="font-serif text-xl font-bold text-sidebar-foreground">
                                    FarmCast
                                </span>
                            )}
                        </Link>

                        {/* Close button on mobile */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 md:hidden"
                            onClick={onClose}
                        >
                            <X className="h-4 w-4" />
                        </Button>

                        {/* Collapse button on desktop */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 hidden md:flex"
                            onClick={() => setCollapsed(!collapsed)}
                        >
                            {collapsed ? (
                                <ChevronRight className="h-4 w-4" />
                            ) : (
                                <ChevronLeft className="h-4 w-4" />
                            )}
                        </Button>
                    </div>

                    {/* Navigation */}
                    <ScrollArea className="flex-1 py-4">
                        <nav className="space-y-1 px-2">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => handleTabChange(item.id)}
                                    className={cn(
                                        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                                        activeTab === item.id
                                            ? "bg-sidebar-primary text-sidebar-primary-foreground"
                                            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                                    )}
                                >
                                    <item.icon className="h-5 w-5 flex-shrink-0" />
                                    {!collapsed && <span>{item.label}</span>}
                                </button>
                            ))}
                        </nav>
                    </ScrollArea>
                </div>
            </aside>
        </>
    );
};

export default DashboardSidebar;
