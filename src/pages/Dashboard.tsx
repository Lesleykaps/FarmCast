import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardOverview from "@/components/dashboard/DashboardOverview";
import WeatherDashboard from "@/components/WeatherDashboard";
import AlertsSection from "@/components/AlertsSection";
import CropAdvisory from "@/components/CropAdvisory";

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState("overview");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const renderContent = () => {
        switch (activeTab) {
            case "overview":
                return (
                    <div className="space-y-6 md:space-y-8">
                        <DashboardOverview />
                        <div className="grid gap-6 lg:grid-cols-2">
                            <div className="bg-card rounded-lg border overflow-hidden">
                                <WeatherDashboard />
                            </div>
                            <div className="bg-card rounded-lg border overflow-hidden">
                                <AlertsSection />
                            </div>
                        </div>
                    </div>
                );
            case "weather":
                return <WeatherDashboard />;
            case "alerts":
                return <AlertsSection />;
            case "farm":
                return <CropAdvisory />;
            case "settings":
                return (
                    <div className="text-center py-20">
                        <h2 className="text-2xl font-bold text-foreground mb-2">
                            Settings
                        </h2>
                        <p className="text-muted-foreground">
                            Settings page coming soon. Manage your profile, notifications, and
                            preferences here.
                        </p>
                    </div>
                );
            default:
                return <DashboardOverview />;
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <DashboardSidebar
                activeTab={activeTab}
                onTabChange={setActiveTab}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />
            {/* Main content - push right on desktop for sidebar */}
            <div className="md:pl-64 transition-all duration-300">
                <DashboardHeader onMenuClick={() => setSidebarOpen(true)} />
                <main className="p-4 md:p-6">{renderContent()}</main>
            </div>
        </div>
    );
};

export default Dashboard;
