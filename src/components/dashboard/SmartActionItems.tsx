import { useMemo, useState, useCallback, useEffect } from "react";
import { ClipboardCheck, Check } from "lucide-react";
import { useFarmer } from "@/context/FarmerContext";
import { useWeather } from "@/hooks/useWeather";
import { getLocationCoordinates } from "@/data/locationCoordinates";
import { generateCropGuidance } from "@/services/cropGuideAI";

const STORAGE_KEY = "farmcast_action_items_checked";

interface ActionItem {
  id: string;
  title: string;
  description: string;
  cropName: string;
  priority: "high" | "medium" | "low";
}

const PRIORITY_DOT: Record<string, string> = {
  high: "bg-red-500",
  medium: "bg-amber-500",
  low: "bg-primary",
};

function getTodayKey(): string {
  return new Date().toISOString().split("T")[0];
}

function getCheckedItems(): Set<string> {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return new Set();
    const parsed = JSON.parse(stored);
    // Reset if it's a different day
    if (parsed.date !== getTodayKey()) {
      localStorage.removeItem(STORAGE_KEY);
      return new Set();
    }
    return new Set(parsed.items || []);
  } catch {
    return new Set();
  }
}

function saveCheckedItems(items: Set<string>) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ date: getTodayKey(), items: Array.from(items) })
  );
}

const SmartActionItems = () => {
  const { farmer } = useFarmer();
  const [checkedItems, setCheckedItems] = useState<Set<string>>(
    () => getCheckedItems()
  );

  const coordinates = useMemo(
    () =>
      getLocationCoordinates(
        farmer?.location?.province,
        farmer?.location?.district
      ),
    [farmer?.location?.province, farmer?.location?.district]
  );

  const { data: weather } = useWeather(
    coordinates.latitude,
    coordinates.longitude
  );

  const cropIds = farmer?.crops && farmer.crops.length > 0 ? farmer.crops : [];

  const actionItems = useMemo((): ActionItem[] => {
    if (cropIds.length === 0) return [];

    const items: ActionItem[] = [];
    const seen = new Set<string>();

    for (const cropId of cropIds) {
      const guidance = generateCropGuidance(
        cropId,
        weather || null,
        farmer?.location?.province
      );
      if (!guidance) continue;

      // Add top recommendations as action items
      for (const rec of guidance.recommendations) {
        const key = `${rec.category}-${rec.title}`;
        if (seen.has(key)) continue;
        seen.add(key);

        items.push({
          id: `${cropId}-${rec.category}-${rec.title}`.replace(/\s+/g, "-").toLowerCase(),
          title: rec.title,
          description: `${rec.description.slice(0, 80)}${rec.description.length > 80 ? "..." : ""}`,
          cropName: guidance.cropName,
          priority: rec.priority,
        });
      }

      // Add top checklist items
      for (const item of guidance.weeklyChecklist.slice(0, 2)) {
        const key = `checklist-${item}`;
        if (seen.has(key)) continue;
        seen.add(key);

        items.push({
          id: `${cropId}-checklist-${item}`.replace(/\s+/g, "-").toLowerCase(),
          title: item,
          description: `Weekly task for ${guidance.cropName} (${guidance.currentStage.name})`,
          cropName: guidance.cropName,
          priority: "medium",
        });
      }
    }

    // Sort by priority and limit
    const priorityOrder: Record<string, number> = {
      high: 0,
      medium: 1,
      low: 2,
    };
    return items
      .sort((a, b) => (priorityOrder[a.priority] ?? 2) - (priorityOrder[b.priority] ?? 2))
      .slice(0, 5);
  }, [cropIds, weather, farmer?.location?.province]);

  const toggleItem = useCallback((id: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      saveCheckedItems(next);
      return next;
    });
  }, []);

  // Reset on day change
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.date !== getTodayKey()) {
          setCheckedItems(new Set());
          localStorage.removeItem(STORAGE_KEY);
        }
      } catch {
        // ignore
      }
    }
  }, []);

  if (cropIds.length === 0 || actionItems.length === 0) return null;

  const completedCount = actionItems.filter((item) =>
    checkedItems.has(item.id)
  ).length;

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <ClipboardCheck className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground">
              Today's Actions
            </h3>
            <p className="text-[10px] text-muted-foreground">
              AI-generated tasks based on weather & crop stage
            </p>
          </div>
        </div>
        <span className="text-xs text-muted-foreground">
          {completedCount}/{actionItems.length} done
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-muted rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-primary rounded-full transition-all duration-300"
          style={{
            width: `${actionItems.length > 0 ? (completedCount / actionItems.length) * 100 : 0}%`,
          }}
        />
      </div>

      {/* Action items */}
      <div className="space-y-1">
        {actionItems.map((item) => {
          const isChecked = checkedItems.has(item.id);
          const dotColor = PRIORITY_DOT[item.priority] || PRIORITY_DOT.low;

          return (
            <button
              key={item.id}
              className={`w-full flex items-start gap-3 p-2.5 rounded-lg transition-colors text-left ${
                isChecked
                  ? "opacity-50"
                  : "hover:bg-muted/50"
              }`}
              onClick={() => toggleItem(item.id)}
            >
              {/* Checkbox */}
              <div
                className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                  isChecked
                    ? "bg-primary border-primary"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {isChecked && (
                  <Check className="w-3 h-3 text-primary-foreground" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${dotColor} flex-shrink-0`} />
                  <span
                    className={`text-sm font-medium text-foreground ${
                      isChecked ? "line-through" : ""
                    }`}
                  >
                    {item.title}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5 pl-3.5">
                  {item.description}
                </p>
                <span className="text-[10px] text-muted-foreground/60 pl-3.5">
                  {item.cropName}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SmartActionItems;
