-- FarmCast Database Migration: Add Authentication Fields
-- Run this in Supabase SQL Editor after 001_create_farmers.sql

-- Add authentication-related columns to farmers table
ALTER TABLE farmers
ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
ADD COLUMN IF NOT EXISTS username VARCHAR(50) UNIQUE,
ADD COLUMN IF NOT EXISTS email VARCHAR(255);

-- Create index for faster lookups by user_id
CREATE INDEX IF NOT EXISTS idx_farmers_user_id ON farmers(user_id);
CREATE INDEX IF NOT EXISTS idx_farmers_username ON farmers(username);

-- Drop old permissive policies
DROP POLICY IF EXISTS "Allow all operations on farmers" ON farmers;
DROP POLICY IF EXISTS "Allow all operations on farmer_crops" ON farmer_crops;
DROP POLICY IF EXISTS "Allow all operations on farmer_livestock" ON farmer_livestock;

-- Create secure Row Level Security policies
-- Users can only see and modify their own data

-- Farmers table policies
CREATE POLICY "Users can view own farmer profile"
ON farmers FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own farmer profile"
ON farmers FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own farmer profile"
ON farmers FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own farmer profile"
ON farmers FOR DELETE
USING (auth.uid() = user_id);

-- Farmer crops table policies
CREATE POLICY "Users can view own crops"
ON farmer_crops FOR SELECT
USING (farmer_id IN (SELECT id FROM farmers WHERE user_id = auth.uid()));

CREATE POLICY "Users can insert own crops"
ON farmer_crops FOR INSERT
WITH CHECK (farmer_id IN (SELECT id FROM farmers WHERE user_id = auth.uid()));

CREATE POLICY "Users can update own crops"
ON farmer_crops FOR UPDATE
USING (farmer_id IN (SELECT id FROM farmers WHERE user_id = auth.uid()))
WITH CHECK (farmer_id IN (SELECT id FROM farmers WHERE user_id = auth.uid()));

CREATE POLICY "Users can delete own crops"
ON farmer_crops FOR DELETE
USING (farmer_id IN (SELECT id FROM farmers WHERE user_id = auth.uid()));

-- Farmer livestock table policies
CREATE POLICY "Users can view own livestock"
ON farmer_livestock FOR SELECT
USING (farmer_id IN (SELECT id FROM farmers WHERE user_id = auth.uid()));

CREATE POLICY "Users can insert own livestock"
ON farmer_livestock FOR INSERT
WITH CHECK (farmer_id IN (SELECT id FROM farmers WHERE user_id = auth.uid()));

CREATE POLICY "Users can update own livestock"
ON farmer_livestock FOR UPDATE
USING (farmer_id IN (SELECT id FROM farmers WHERE user_id = auth.uid()))
WITH CHECK (farmer_id IN (SELECT id FROM farmers WHERE user_id = auth.uid()));

CREATE POLICY "Users can delete own livestock"
ON farmer_livestock FOR DELETE
USING (farmer_id IN (SELECT id FROM farmers WHERE user_id = auth.uid()));
