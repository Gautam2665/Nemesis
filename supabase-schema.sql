-- ============================================================
-- NEMESIS ESPORTS - COMMAND DECK | DATABASE SCHEMA
-- ============================================================
-- Run this entire script in the Supabase SQL Editor.
-- It sets up the core tables, UUID generation, unique slot numbers,
-- and automated timestamp updates.
-- ============================================================

-- Enable UUID extension (if not already enabled)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- 1. REGISTRATIONS TABLE
-- ==========================================
CREATE TABLE IF NOT EXISTS public.registrations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tournament_id TEXT NOT NULL,
    player_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT NOT NULL,
    game_uid TEXT UNIQUE NOT NULL,
    team_name TEXT,
    
    -- Auto-incrementing slot number specifically for exactly 1024 slots
    slot_number SERIAL,
    
    -- Status tracking (pending, confirmed, rejected)
    status TEXT NOT NULL DEFAULT 'confirmed',
    
    -- Telemetry
    registration_ip TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==========================================
-- 2. SPONSOR DECK TRACKING (Optional for later)
-- ==========================================
CREATE TABLE IF NOT EXISTS public.deck_scans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scanned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    user_agent TEXT,
    source TEXT DEFAULT 'pamphlet_qr'
);

-- ==========================================
-- 3. TRIGGERS & FUNCTIONS
-- ==========================================

-- Function to automatically update the 'updated_at' timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Attach trigger to registrations table
DROP TRIGGER IF EXISTS update_registrations_updated_at ON public.registrations;
CREATE TRIGGER update_registrations_updated_at
    BEFORE UPDATE ON public.registrations
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ==========================================
-- 4. ROW LEVEL SECURITY (RLS)
-- ==========================================
-- We enable RLS to secure the database from public front-end queries.
-- We only read/write from the backend (/api/register) using the Service Role Key,
-- which intentionally bypasses these policies.

ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deck_scans ENABLE ROW LEVEL SECURITY;

-- If you ever want the leaderboard to query directly from the frontend using the ANON key,
-- run this policy (Optional - safe to run):
CREATE POLICY "Allow public read access to leaderboard data" 
ON public.registrations 
FOR SELECT 
USING (status = 'confirmed');
