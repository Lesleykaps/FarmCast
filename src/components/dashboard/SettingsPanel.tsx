import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Check, Plus, X, Loader2, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFarmer } from "@/context/FarmerContext";
import { zimbabweProvinces, cropOptions, livestockOptions } from "@/data/zimbabweLocations";
import { useToast } from "@/hooks/use-toast";

type SettingsTab = "profile" | "notifications" | "crops" | "account";

const tabs: { id: SettingsTab; label: string }[] = [
  { id: "profile", label: "Profile" },
  { id: "notifications", label: "Notifications" },
  { id: "crops", label: "Crop Management" },
  { id: "account", label: "Account" },
];

const SettingsPanel = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-h2 text-foreground mb-1">Settings</h2>
        <p className="text-sm text-muted-foreground">
          Manage your profile, notifications, and account.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Tab navigation */}
        <nav className="flex md:flex-col gap-1 md:w-48 flex-shrink-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-3 py-2 text-sm rounded-lg text-left transition-colors duration-150",
                activeTab === tab.id
                  ? "bg-muted font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <div className="flex-1 min-w-0 max-w-2xl">
          {activeTab === "profile" && <ProfileSection />}
          {activeTab === "notifications" && <NotificationsSection />}
          {activeTab === "crops" && <CropManagementSection />}
          {activeTab === "account" && <AccountSection />}
        </div>
      </div>
    </div>
  );
};

/* ───────── Profile ───────── */

const ProfileSection = () => {
  const { farmer, updateProfile, isSaving } = useFarmer();
  const { toast } = useToast();

  const [fullName, setFullName] = useState(farmer?.fullName || "");
  const [email] = useState(farmer?.email || "");
  const [phoneNumber, setPhoneNumber] = useState(farmer?.phoneNumber || "");
  const [province, setProvince] = useState(farmer?.location?.province || "");
  const [district, setDistrict] = useState(farmer?.location?.district || "");

  const selectedProvince = zimbabweProvinces.find((p) => p.name === province);
  const districts = selectedProvince?.districts || [];

  const handleSave = async () => {
    if (!farmer) return;
    await updateProfile({
      ...farmer,
      fullName,
      phoneNumber,
      location: { province, district },
    });
    toast({ title: "Profile updated" });
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Profile" description="Your personal information." />

      <div className="space-y-4">
        <Field label="Full name">
          <Input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="h-10 rounded-lg"
          />
        </Field>

        <Field label="Email" hint="Cannot be changed">
          <Input value={email} disabled className="h-10 rounded-lg bg-muted/50" />
        </Field>

        <Field label="Phone number">
          <Input
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+263 7X XXX XXXX"
            className="h-10 rounded-lg"
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Province">
            <Select
              value={province || undefined}
              onValueChange={(v) => {
                setProvince(v);
                setDistrict("");
              }}
            >
              <SelectTrigger className="h-10 rounded-lg">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {zimbabweProvinces.map((p) => (
                  <SelectItem key={p.name} value={p.name}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="District">
            <Select
              value={district || undefined}
              onValueChange={setDistrict}
              disabled={!province}
            >
              <SelectTrigger className="h-10 rounded-lg">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {districts.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>
      </div>

      <div className="pt-2">
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className="rounded-lg"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            "Save Changes"
          )}
        </Button>
      </div>
    </div>
  );
};

/* ───────── Notifications ───────── */

const NotificationsSection = () => {
  const [sms, setSms] = useState(true);
  const [whatsapp, setWhatsapp] = useState(true);
  const [push, setPush] = useState(false);
  const [frequency, setFrequency] = useState("immediate");
  const { toast } = useToast();

  const handleSave = () => {
    // Store in localStorage since there's no DB column for this yet
    localStorage.setItem(
      "farmcast_notification_prefs",
      JSON.stringify({ sms, whatsapp, push, frequency })
    );
    toast({ title: "Notification preferences saved" });
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Notifications"
        description="Choose how and when you receive alerts."
      />

      <div className="space-y-5">
        <ToggleRow
          label="SMS Alerts"
          description="Receive alerts via text message"
          checked={sms}
          onChange={setSms}
        />
        <ToggleRow
          label="WhatsApp Alerts"
          description="Receive alerts via WhatsApp"
          checked={whatsapp}
          onChange={setWhatsapp}
        />
        <ToggleRow
          label="Push Notifications"
          description="Browser push notifications"
          checked={push}
          onChange={setPush}
        />
      </div>

      <div className="border-t border-border pt-5">
        <Field label="Alert Frequency">
          <Select value={frequency} onValueChange={setFrequency}>
            <SelectTrigger className="h-10 rounded-lg w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="immediate">Immediate</SelectItem>
              <SelectItem value="daily">Daily digest</SelectItem>
              <SelectItem value="weekly">Weekly summary</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </div>

      <div className="pt-2">
        <Button onClick={handleSave} className="rounded-lg">
          Save Preferences
        </Button>
      </div>
    </div>
  );
};

/* ───────── Crop Management ───────── */

const CropManagementSection = () => {
  const { farmer, updateProfile } = useFarmer();
  const { toast } = useToast();

  const currentCrops = farmer?.crops || [];
  const currentLivestock = farmer?.livestock || [];
  const showCrops =
    !farmer?.farmingType ||
    farmer.farmingType === "crops" ||
    farmer.farmingType === "both";
  const showLivestock =
    farmer?.farmingType === "livestock" || farmer?.farmingType === "both";

  const removeCrop = async (cropId: string) => {
    if (!farmer) return;
    await updateProfile({
      ...farmer,
      crops: currentCrops.filter((c) => c !== cropId),
    });
    toast({ title: "Crop removed" });
  };

  const addCrop = async (cropId: string) => {
    if (!farmer || currentCrops.includes(cropId)) return;
    await updateProfile({
      ...farmer,
      crops: [...currentCrops, cropId],
    });
    toast({ title: "Crop added" });
  };

  const removeLivestock = async (id: string) => {
    if (!farmer) return;
    await updateProfile({
      ...farmer,
      livestock: currentLivestock.filter((l) => l !== id),
    });
    toast({ title: "Livestock removed" });
  };

  const addLivestock = async (id: string) => {
    if (!farmer || currentLivestock.includes(id)) return;
    await updateProfile({
      ...farmer,
      livestock: [...currentLivestock, id],
    });
    toast({ title: "Livestock added" });
  };

  const availableCrops = cropOptions.filter(
    (c) => !currentCrops.includes(c.id)
  );
  const availableLivestock = livestockOptions.filter(
    (l) => !currentLivestock.includes(l.id)
  );

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Crop Management"
        description="Add or remove crops and livestock you're tracking."
      />

      {/* Current crops */}
      {showCrops && (
        <div className="space-y-3">
          <p className="text-sm font-medium text-foreground">Your Crops</p>
          {currentCrops.length === 0 ? (
            <p className="text-sm text-muted-foreground">No crops tracked yet.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {currentCrops.map((id) => {
                const crop = cropOptions.find((c) => c.id === id);
                return (
                  <span
                    key={id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-sm text-foreground bg-card"
                  >
                    {crop?.name || id}
                    <button
                      onClick={() => removeCrop(id)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                );
              })}
            </div>
          )}
          {availableCrops.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {availableCrops.map((crop) => (
                <button
                  key={crop.id}
                  onClick={() => addCrop(crop.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-dashed border-border text-sm text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
                >
                  <Plus className="w-3 h-3" />
                  {crop.name}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Current livestock */}
      {showLivestock && (
        <div className="space-y-3 border-t border-border pt-5">
          <p className="text-sm font-medium text-foreground">Your Livestock</p>
          {currentLivestock.length === 0 ? (
            <p className="text-sm text-muted-foreground">No livestock tracked yet.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {currentLivestock.map((id) => {
                const animal = livestockOptions.find((l) => l.id === id);
                return (
                  <span
                    key={id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-sm text-foreground bg-card"
                  >
                    {animal?.name || id}
                    <button
                      onClick={() => removeLivestock(id)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                );
              })}
            </div>
          )}
          {availableLivestock.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {availableLivestock.map((animal) => (
                <button
                  key={animal.id}
                  onClick={() => addLivestock(animal.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-dashed border-border text-sm text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
                >
                  <Plus className="w-3 h-3" />
                  {animal.name}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* ───────── Account ───────── */

const AccountSection = () => {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Account"
        description="Manage your account settings."
      />

      {/* Change password info */}
      <div className="rounded-xl border border-border p-5">
        <p className="text-sm font-medium text-foreground mb-1">
          Change password
        </p>
        <p className="text-xs text-muted-foreground mb-3">
          Use the password reset flow to change your password securely.
        </p>
        <Button variant="outline" size="sm" className="rounded-lg" disabled>
          Send Reset Email
        </Button>
      </div>

      {/* Danger zone */}
      <div className="rounded-xl border border-destructive/20 p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">
              Delete account
            </p>
            <p className="text-xs text-muted-foreground mb-3">
              Permanently delete your account and all associated data. This
              action cannot be undone.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="rounded-lg border-destructive/30 text-destructive hover:bg-destructive/10"
              onClick={() => setIsDeleteOpen(true)}
            >
              Delete Account
            </Button>
          </div>
        </div>
      </div>

      {/* Delete confirmation dialog */}
      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete account</DialogTitle>
            <DialogDescription>
              This will permanently delete your account, farm data, and all
              notification preferences. Type <strong>delete</strong> to confirm.
            </DialogDescription>
          </DialogHeader>
          <Input
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            placeholder='Type "delete" to confirm'
            className="h-10 rounded-lg"
          />
          <DialogFooter>
            <Button
              variant="ghost"
              size="sm"
              className="rounded-lg"
              onClick={() => {
                setIsDeleteOpen(false);
                setConfirmText("");
              }}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              className="rounded-lg"
              disabled={confirmText.toLowerCase() !== "delete"}
            >
              Delete Forever
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

/* ───────── Shared helpers ───────── */

const SectionHeader = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className="pb-4 border-b border-border">
    <h3 className="text-sm font-medium text-foreground">{title}</h3>
    <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
  </div>
);

const Field = ({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) => (
  <div className="space-y-1.5">
    <div className="flex items-baseline justify-between">
      <Label className="text-sm">{label}</Label>
      {hint && <span className="text-[11px] text-muted-foreground">{hint}</span>}
    </div>
    {children}
  </div>
);

const ToggleRow = ({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) => (
  <div className="flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-foreground">{label}</p>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
    <Switch checked={checked} onCheckedChange={onChange} />
  </div>
);

export default SettingsPanel;
