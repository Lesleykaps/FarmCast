import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CloudRain,
  Sun,
  Snowflake,
  Thermometer,
  Wind,
  AlertTriangle,
  Clock,
  Bell,
} from "lucide-react";

const AlertsSection = () => {
  const alertTypes = [
    {
      icon: CloudRain,
      title: "Heavy Rain",
      trigger: ">30mm in 24hrs",
      leadTime: "48 hours",
      color: "bg-chart-3",
      textColor: "text-chart-3",
    },
    {
      icon: Sun,
      title: "Drought Warning",
      trigger: "<5mm in 14 days",
      leadTime: "7 days",
      color: "bg-chart-4",
      textColor: "text-chart-4",
    },
    {
      icon: Snowflake,
      title: "Frost Alert",
      trigger: "Temp <2°C",
      leadTime: "24 hours",
      color: "bg-chart-5",
      textColor: "text-chart-5",
    },
    {
      icon: Thermometer,
      title: "Heatwave",
      trigger: ">35°C for 3+ days",
      leadTime: "48 hours",
      color: "bg-destructive",
      textColor: "text-destructive",
    },
    {
      icon: Wind,
      title: "Strong Winds",
      trigger: ">40 km/h",
      leadTime: "12 hours",
      color: "bg-muted",
      textColor: "text-muted-foreground",
    },
  ];

  const activeAlerts = [
    {
      type: "Heavy Rain Expected",
      severity: "warning",
      location: "Mashonaland East",
      message: "30-40mm rainfall expected Wednesday-Thursday. Postpone fertilizer application.",
      time: "2 hours ago",
    },
    {
      type: "Optimal Planting Window",
      severity: "info",
      location: "Manicaland Province",
      message: "Soil moisture conditions ideal for maize planting next 5 days.",
      time: "4 hours ago",
    },
  ];

  return (
    <section id="alerts" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <Bell className="w-3 h-3 mr-1" />
            Smart Alerts
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Never Miss Critical Weather Events
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Receive timely alerts before extreme weather hits your farm. Our AI analyzes
            patterns to give you maximum lead time for preparation.
          </p>
        </div>

        {/* Alert Types Grid */}
        <div className="grid md:grid-cols-5 gap-4 mb-12">
          {alertTypes.map((alert) => (
            <Card key={alert.title} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div
                  className={`w-14 h-14 rounded-full ${alert.color}/20 flex items-center justify-center mx-auto mb-4`}
                >
                  <alert.icon className={`w-7 h-7 ${alert.textColor}`} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{alert.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{alert.trigger}</p>
                <div className="flex items-center justify-center gap-1 text-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-primary font-medium">{alert.leadTime}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Active Alerts Demo */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-chart-4" />
                Active Alerts for Your Region
              </CardTitle>
              <Badge>Live</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeAlerts.map((alert, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-l-4 ${
                  alert.severity === "warning"
                    ? "bg-chart-4/10 border-chart-4"
                    : "bg-chart-1/10 border-chart-1"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={alert.severity === "warning" ? "destructive" : "secondary"}
                      className={
                        alert.severity === "warning"
                          ? "bg-chart-4 text-foreground"
                          : "bg-chart-1 text-foreground"
                      }
                    >
                      {alert.type}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{alert.location}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{alert.time}</span>
                </div>
                <p className="text-foreground">{alert.message}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AlertsSection;
