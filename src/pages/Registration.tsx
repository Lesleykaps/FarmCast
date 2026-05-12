import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import WelcomeStep from "@/components/registration/WelcomeStep";
import LocationStep from "@/components/registration/LocationStep";
import FarmingTypeStep from "@/components/registration/FarmingTypeStep";
import CropLivestockStep from "@/components/registration/CropLivestockStep";
import { useFarmer, FarmerProfile } from "@/context/FarmerContext";
import { FarmingType } from "@/data/zimbabweLocations";
import { supabase } from "@/integrations/supabase";
import { useToast } from "@/hooks/use-toast";

const TOTAL_STEPS = 4;

const Registration = () => {
  const navigate = useNavigate();
  const { updateProfile, isSaving } = useFarmer();
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = useState(1);
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phoneNumber: "",
    province: "",
    district: "",
    farmingType: "" as FarmingType | "",
    crops: [] as string[],
    livestock: [] as string[],
  });

  const progress = (currentStep / TOTAL_STEPS) * 100;

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return (
          isValidEmail(formData.email) &&
          formData.username.trim().length >= 3 &&
          formData.password.length >= 6 &&
          formData.password === formData.confirmPassword &&
          formData.fullName.trim().length >= 2 &&
          formData.phoneNumber.length >= 6
        );
      case 2:
        return formData.province && formData.district;
      case 3:
        return formData.farmingType !== "";
      case 4: {
        const needsCrops =
          formData.farmingType === "crops" || formData.farmingType === "both";
        const needsLivestock =
          formData.farmingType === "livestock" ||
          formData.farmingType === "both";
        return (
          (!needsCrops || formData.crops.length > 0) &&
          (!needsLivestock || formData.livestock.length > 0)
        );
      }
      default:
        return false;
    }
  };

  const handleNext = async () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsSigningUp(true);
      try {
        const { data: authData, error: authError } =
          await supabase.auth.signUp({
            email: formData.email,
            password: formData.password,
            options: {
              data: {
                username: formData.username,
                full_name: formData.fullName,
              },
            },
          });

        if (authError) {
          throw new Error(authError.message || "Authentication failed");
        }
        if (!authData.user) {
          throw new Error("Failed to create user account");
        }

        const profile: FarmerProfile = {
          id: crypto.randomUUID(),
          userId: authData.user.id,
          email: formData.email,
          username: formData.username,
          fullName: formData.fullName,
          phoneNumber: formData.phoneNumber,
          location: {
            province: formData.province,
            district: formData.district,
          },
          farmingType: formData.farmingType as FarmingType,
          crops: formData.crops,
          livestock: formData.livestock,
          createdAt: new Date().toISOString(),
        };

        await updateProfile(profile);

        toast({
          title: "Account created!",
          description:
            "Welcome to FarmCast. Check your email to verify your account.",
        });

        navigate("/dashboard");
      } catch (error: unknown) {
        const errorMessage =
          error instanceof Error ? error.message : "Failed to create account";
        toast({
          title: "Registration failed",
          description: errorMessage,
          variant: "destructive",
        });
      } finally {
        setIsSigningUp(false);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate("/");
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <WelcomeStep
            email={formData.email}
            username={formData.username}
            password={formData.password}
            confirmPassword={formData.confirmPassword}
            fullName={formData.fullName}
            phoneNumber={formData.phoneNumber}
            onEmailChange={(value) =>
              setFormData({ ...formData, email: value })
            }
            onUsernameChange={(value) =>
              setFormData({ ...formData, username: value })
            }
            onPasswordChange={(value) =>
              setFormData({ ...formData, password: value })
            }
            onConfirmPasswordChange={(value) =>
              setFormData({ ...formData, confirmPassword: value })
            }
            onFullNameChange={(value) =>
              setFormData({ ...formData, fullName: value })
            }
            onPhoneNumberChange={(value) =>
              setFormData({ ...formData, phoneNumber: value })
            }
          />
        );
      case 2:
        return (
          <LocationStep
            province={formData.province}
            district={formData.district}
            onProvinceChange={(value) =>
              setFormData((prev) => ({ ...prev, province: value }))
            }
            onDistrictChange={(value) =>
              setFormData((prev) => ({ ...prev, district: value }))
            }
          />
        );
      case 3:
        return (
          <FarmingTypeStep
            farmingType={formData.farmingType}
            onFarmingTypeChange={(value) =>
              setFormData({ ...formData, farmingType: value })
            }
          />
        );
      case 4:
        return (
          <CropLivestockStep
            farmingType={formData.farmingType as FarmingType}
            selectedCrops={formData.crops}
            selectedLivestock={formData.livestock}
            onCropsChange={(value) =>
              setFormData({ ...formData, crops: value })
            }
            onLivestockChange={(value) =>
              setFormData({ ...formData, livestock: value })
            }
          />
        );
      default:
        return null;
    }
  };

  const isProcessing = isSaving || isSigningUp;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="py-6 px-6 flex items-center justify-between">
        <Link
          to="/"
          className="font-serif text-xl text-foreground tracking-tight"
        >
          FarmCast
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            Step {currentStep} of {TOTAL_STEPS}
          </span>
          <Link
            to="/login"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Already have an account?
          </Link>
        </div>
      </header>

      {/* Progress bar — thin, full-width */}
      <div className="h-0.5 bg-border">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">{renderStep()}</div>
      </main>

      {/* Footer navigation */}
      <footer className="py-6 px-6 border-t border-border">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={handleBack}
            className="gap-2 rounded-lg text-muted-foreground"
            disabled={isProcessing}
          >
            <ArrowLeft className="w-4 h-4" />
            {currentStep === 1 ? "Home" : "Back"}
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed() || isProcessing}
            className="gap-2 rounded-lg"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {isSigningUp ? "Creating..." : "Saving..."}
              </>
            ) : currentStep === TOTAL_STEPS ? (
              <>
                Complete
                <Check className="w-4 h-4" />
              </>
            ) : (
              <>
                Next
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default Registration;
