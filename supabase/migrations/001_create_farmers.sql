-- FarmCast Database Migration: Create Farmers Tables
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard

-- Farmers table: Core farmer profile information
CREATE TABLE IF NOT EXISTS farmers (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    phone_number VARCHAR(20) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    province VARCHAR(50) NOT NULL,
    district VARCHAR(50) NOT NULL,
    farming_type VARCHAR(20) NOT NULL CHECK (farming_type IN ('crops', 'livestock', 'both')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Farmer crops: Many-to-many relationship for crops
CREATE TABLE IF NOT EXISTS farmer_crops (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    farmer_id UUID NOT NULL REFERENCES farmers(id) ON DELETE CASCADE,
    crop_name VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(farmer_id, crop_name)
);

-- Farmer livestock: Many-to-many relationship for livestock
CREATE TABLE IF NOT EXISTS farmer_livestock (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    farmer_id UUID NOT NULL REFERENCES farmers(id) ON DELETE CASCADE,
    livestock_name VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(farmer_id, livestock_name)
);

-- Enable Row Level Security
ALTER TABLE farmers ENABLE ROW LEVEL SECURITY;
ALTER TABLE farmer_crops ENABLE ROW LEVEL SECURITY;
ALTER TABLE farmer_livestock ENABLE ROW LEVEL SECURITY;

-- Permissive policies for MVP (allow all operations)
-- Note: Tighten these when adding user authentication
CREATE POLICY "Allow all operations on farmers" ON farmers FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on farmer_crops" ON farmer_crops FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on farmer_livestock" ON farmer_livestock FOR ALL USING (true) WITH CHECK (true);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_farmers_phone ON farmers(phone_number);
CREATE INDEX IF NOT EXISTS idx_farmer_crops_farmer_id ON farmer_crops(farmer_id);
CREATE INDEX IF NOT EXISTS idx_farmer_livestock_farmer_id ON farmer_livestock(farmer_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for farmers table
DROP TRIGGER IF EXISTS update_farmers_updated_at ON farmers;
CREATE TRIGGER update_farmers_updated_at
    BEFORE UPDATE ON farmers
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
