import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardOverview from "@/components/dashboard/DashboardOverview";
import WeatherDashboard from "@/components/WeatherDashboard";
import AlertsSection from "@/components/AlertsSection";
import CropAdvisory from "@/components/CropAdvisory";
import SettingsPanel from "@/components/dashboard/SettingsPanel";
import AIInsightsCard from "@/components/dashboard/AIInsightsCard";
import CropHealthStrip from "@/components/dashboard/CropHealthStrip";
import RiskSummary from "@/components/dashboard/RiskSummary";
import SmartActionItems from "@/components/dashboard/SmartActionItems";
import HarvestCountdown from "@/components/dashboard/HarvestCountdown";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-6">
            {/* Row 1: Stats overview */}
            <DashboardOverview />

            {/* Row 2: AI Insights + Risk Summary */}
            <div className="grid gap-6 lg:grid-cols-2">
              <AIInsightsCard onNavigateToFarm={() => setActiveTab("farm")} />
              <RiskSummary />
            </div>

            {/* Row 3: Crop Health + Harvest Countdown */}
            <div className="grid gap-6 lg:grid-cols-2">
              <CropHealthStrip
                onNavigateToFarm={() => setActiveTab("farm")}
              />
              <HarvestCountdown />
            </div>

            {/* Row 4: Smart Action Items */}
            <SmartActionItems />

            {/* Row 5: Weather + Alerts */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
                <WeatherDashboard />
              </div>
              <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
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
        return <SettingsPanel />;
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
      <div className="md:pl-60 transition-all duration-200">
        <DashboardHeader onMenuClick={() => setSidebarOpen(true)} />
        <main className="p-4 md:p-6 max-w-6xl">{renderContent()}</main>
      </div>
    </div>
  );
};

export default Dashboard;
