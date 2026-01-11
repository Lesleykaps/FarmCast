import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { FarmingType } from "@/data/zimbabweLocations";
import { supabase } from "@/integrations/supabase";
import { User } from "@supabase/supabase-js";

export interface FarmerProfile {
    id: string;
    userId: string;
    email: string;
    username: string;
    phoneNumber: string;
    fullName: string;
    location: {
        province: string;
        district: string;
    };
    farmingType: FarmingType;
    crops: string[];
    livestock: string[];
    createdAt: string;
}

interface FarmerContextType {
    user: User | null;
    farmer: FarmerProfile | null;
    isAuthenticated: boolean;
    isRegistered: boolean;
    isLoading: boolean;
    isSaving: boolean;
    login: (email: string, password: string) => Promise<{ error: string | null }>;
    logout: () => Promise<void>;
    updateProfile: (profile: FarmerProfile) => Promise<void>;
    clearProfile: () => void;
}

const STORAGE_KEY = "farmcast_farmer_profile";

const FarmerContext = createContext<FarmerContextType | undefined>(undefined);

// Convert database row to FarmerProfile
const dbToProfile = (
    farmer: {
        id: string;
        user_id: string;
        email: string;
        username: string;
        phone_number: string;
        full_name: string;
        province: string;
        district: string;
        farming_type: string;
        created_at: string;
    },
    crops: string[],
    livestock: string[]
): FarmerProfile => ({
    id: farmer.id,
    userId: farmer.user_id,
    email: farmer.email || "",
    username: farmer.username || "",
    phoneNumber: farmer.phone_number,
    fullName: farmer.full_name,
    location: {
        province: farmer.province,
        district: farmer.district,
    },
    farmingType: farmer.farming_type as FarmingType,
    crops,
    livestock,
    createdAt: farmer.created_at,
});

export function FarmerProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [farmer, setFarmer] = useState<FarmerProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    // Load farmer profile for authenticated user
    const loadFarmerProfile = async (userId: string) => {
        try {
            const { data: dbFarmer, error } = await supabase
                .from("farmers")
                .select("*")
                .eq("user_id", userId)
                .single();

            if (error || !dbFarmer) {
                // No farmer profile yet, check localStorage as fallback
                const stored = localStorage.getItem(STORAGE_KEY);
                if (stored) {
                    const localProfile = JSON.parse(stored);
                    if (localProfile.userId === userId) {
                        setFarmer(localProfile);
                    }
                }
                return;
            }

            // Load crops
            const { data: crops } = await supabase
                .from("farmer_crops")
                .select("crop_name")
                .eq("farmer_id", dbFarmer.id);

            // Load livestock
            const { data: livestock } = await supabase
                .from("farmer_livestock")
                .select("livestock_name")
                .eq("farmer_id", dbFarmer.id);

            const profile = dbToProfile(
                dbFarmer,
                crops?.map((c) => c.crop_name) || [],
                livestock?.map((l) => l.livestock_name) || []
            );

            localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
            setFarmer(profile);
        } catch (error) {
            console.error("Failed to load farmer profile:", error);
        }
    };

    // Initialize auth state
    useEffect(() => {
        const initAuth = async () => {
            try {
                // Get current session
                const { data: { session } } = await supabase.auth.getSession();

                if (session?.user) {
                    setUser(session.user);
                    await loadFarmerProfile(session.user.id);
                } else {
                    // No session, check localStorage for offline access
                    const stored = localStorage.getItem(STORAGE_KEY);
                    if (stored) {
                        setFarmer(JSON.parse(stored));
                    }
                }
            } catch (error) {
                console.error("Failed to initialize auth:", error);
            } finally {
                setIsLoading(false);
            }
        };

        initAuth();

        // Subscribe to auth state changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                if (event === "SIGNED_IN" && session?.user) {
                    setUser(session.user);
                    await loadFarmerProfile(session.user.id);
                } else if (event === "SIGNED_OUT") {
                    setUser(null);
                    setFarmer(null);
                    localStorage.removeItem(STORAGE_KEY);
                }
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const login = async (email: string, password: string): Promise<{ error: string | null }> => {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) {
                return { error: error.message };
            }

            if (data.user) {
                setUser(data.user);
                await loadFarmerProfile(data.user.id);
            }

            return { error: null };
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Login failed";
            return { error: errorMessage };
        }
    };

    const logout = async (): Promise<void> => {
        try {
            await supabase.auth.signOut();
            setUser(null);
            setFarmer(null);
            localStorage.removeItem(STORAGE_KEY);
        } catch (error) {
            console.error("Failed to logout:", error);
        }
    };

    const updateProfile = async (profile: FarmerProfile): Promise<void> => {
        setIsSaving(true);

        try {
            // Always save to localStorage first (offline-first approach)
            localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
            setFarmer(profile);

            // Then try to save to Supabase
            try {
                // Check if farmer exists
                const { data: existingFarmer } = await supabase
                    .from("farmers")
                    .select("id")
                    .eq("id", profile.id)
                    .single();

                if (existingFarmer) {
                    // Update existing farmer
                    await supabase
                        .from("farmers")
                        .update({
                            user_id: profile.userId,
                            email: profile.email,
                            username: profile.username,
                            phone_number: profile.phoneNumber,
                            full_name: profile.fullName,
                            province: profile.location.province,
                            district: profile.location.district,
                            farming_type: profile.farmingType,
                        })
                        .eq("id", profile.id);
                } else {
                    // Insert new farmer
                    await supabase.from("farmers").insert({
                        id: profile.id,
                        user_id: profile.userId,
                        email: profile.email,
                        username: profile.username,
                        phone_number: profile.phoneNumber,
                        full_name: profile.fullName,
                        province: profile.location.province,
                        district: profile.location.district,
                        farming_type: profile.farmingType,
                    });
                }

                // Update crops (delete existing and re-insert)
                await supabase.from("farmer_crops").delete().eq("farmer_id", profile.id);

                if (profile.crops.length > 0) {
                    await supabase.from("farmer_crops").insert(
                        profile.crops.map((crop) => ({
                            farmer_id: profile.id,
                            crop_name: crop,
                        }))
                    );
                }

                // Update livestock (delete existing and re-insert)
                await supabase.from("farmer_livestock").delete().eq("farmer_id", profile.id);

                if (profile.livestock.length > 0) {
                    await supabase.from("farmer_livestock").insert(
                        profile.livestock.map((animal) => ({
                            farmer_id: profile.id,
                            livestock_name: animal,
                        }))
                    );
                }

                console.log("Profile saved to Supabase successfully");
            } catch (supabaseError) {
                // Supabase save failed, but localStorage save succeeded
                console.warn("Failed to save to Supabase, data saved locally:", supabaseError);
            }
        } catch (error) {
            console.error("Failed to save farmer profile:", error);
            throw error;
        } finally {
            setIsSaving(false);
        }
    };

    const clearProfile = () => {
        setFarmer(null);
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (error) {
            console.error("Failed to clear farmer profile:", error);
        }
    };

    return (
        <FarmerContext.Provider
            value={{
                user,
                farmer,
                isAuthenticated: user !== null,
                isRegistered: farmer !== null,
                isLoading,
                isSaving,
                login,
                logout,
                updateProfile,
                clearProfile,
            }}
        >
            {children}
        </FarmerContext.Provider>
    );
}

export function useFarmer() {
    const context = useContext(FarmerContext);
    if (context === undefined) {
        throw new Error("useFarmer must be used within a FarmerProvider");
    }
    return context;
}

