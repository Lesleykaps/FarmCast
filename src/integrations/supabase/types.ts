export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export type FarmingType = "crops" | "livestock" | "both";

export interface Database {
    public: {
        Tables: {
            farmers: {
                Row: {
                    id: string;
                    user_id: string | null;
                    email: string | null;
                    username: string | null;
                    phone_number: string;
                    full_name: string;
                    province: string;
                    district: string;
                    farming_type: FarmingType;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id?: string;
                    email?: string;
                    username?: string;
                    phone_number: string;
                    full_name: string;
                    province: string;
                    district: string;
                    farming_type: FarmingType;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    email?: string;
                    username?: string;
                    phone_number?: string;
                    full_name?: string;
                    province?: string;
                    district?: string;
                    farming_type?: FarmingType;
                    created_at?: string;
                    updated_at?: string;
                };
                Relationships: [];
            };
            farmer_crops: {
                Row: {
                    id: string;
                    farmer_id: string;
                    crop_name: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    farmer_id: string;
                    crop_name: string;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    farmer_id?: string;
                    crop_name?: string;
                    created_at?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: "farmer_crops_farmer_id_fkey";
                        columns: ["farmer_id"];
                        referencedRelation: "farmers";
                        referencedColumns: ["id"];
                    }
                ];
            };
            farmer_livestock: {
                Row: {
                    id: string;
                    farmer_id: string;
                    livestock_name: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    farmer_id: string;
                    livestock_name: string;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    farmer_id?: string;
                    livestock_name?: string;
                    created_at?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: "farmer_livestock_farmer_id_fkey";
                        columns: ["farmer_id"];
                        referencedRelation: "farmers";
                        referencedColumns: ["id"];
                    }
                ];
            };
        };
        Views: Record<string, never>;
        Functions: Record<string, never>;
        Enums: {
            farming_type: FarmingType;
        };
        CompositeTypes: Record<string, never>;
    };
}

// Helper types for easier usage
export type Farmer = Database["public"]["Tables"]["farmers"]["Row"];
export type FarmerInsert = Database["public"]["Tables"]["farmers"]["Insert"];
export type FarmerUpdate = Database["public"]["Tables"]["farmers"]["Update"];

export type FarmerCrop = Database["public"]["Tables"]["farmer_crops"]["Row"];
export type FarmerCropInsert = Database["public"]["Tables"]["farmer_crops"]["Insert"];

export type FarmerLivestock = Database["public"]["Tables"]["farmer_livestock"]["Row"];
export type FarmerLivestockInsert = Database["public"]["Tables"]["farmer_livestock"]["Insert"];
