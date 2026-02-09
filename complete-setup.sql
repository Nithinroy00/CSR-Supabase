-- Complete Supabase Setup Script
-- Run this ENTIRE script in your Supabase SQL Editor
-- This creates all tables and sets up all policies

-- ============================================
-- STEP 1: CREATE USERS TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Drop existing policy if it exists (to avoid conflicts)
DROP POLICY IF EXISTS "Allow all operations for development" ON users;

-- Create policy to allow all operations (for development)
CREATE POLICY "Allow all operations for development" ON users
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- ============================================
-- STEP 2: CREATE HELPER FUNCTION
-- ============================================

-- Create a function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at for users
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- STEP 3: CREATE USER_FILES TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS user_files (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  file_type TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create index on user_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_user_files_user_id ON user_files(user_id);

-- Enable Row Level Security
ALTER TABLE user_files ENABLE ROW LEVEL SECURITY;

-- Drop existing policy if it exists (to avoid conflicts)
DROP POLICY IF EXISTS "Allow all operations for development" ON user_files;

-- Create policy to allow all operations (for development)
CREATE POLICY "Allow all operations for development" ON user_files
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- ============================================
-- STEP 4: CREATE USER_DATA TABLE
-- ============================================

CREATE TABLE IF NOT EXISTS user_data (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  data_key TEXT NOT NULL,
  data_value TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(user_id, data_key)
);

-- Create index on user_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_user_data_user_id ON user_data(user_id);

-- Enable Row Level Security
ALTER TABLE user_data ENABLE ROW LEVEL SECURITY;

-- Drop existing policy if it exists (to avoid conflicts)
DROP POLICY IF EXISTS "Allow all operations for development" ON user_data;

-- Create policy to allow all operations (for development)
CREATE POLICY "Allow all operations for development" ON user_data
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Create trigger to automatically update updated_at for user_data
DROP TRIGGER IF EXISTS update_user_data_updated_at ON user_data;
CREATE TRIGGER update_user_data_updated_at BEFORE UPDATE ON user_data
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- STEP 5: VERIFY SETUP
-- ============================================

-- Check that all tables exist
SELECT 
  'Tables created:' as status,
  tablename 
FROM pg_tables 
WHERE schemaname = 'public' 
  AND tablename IN ('users', 'user_files', 'user_data')
ORDER BY tablename;

-- Check that all policies exist
SELECT 
  'Policies created:' as status,
  tablename,
  policyname
FROM pg_policies
WHERE tablename IN ('users', 'user_files', 'user_data')
ORDER BY tablename, policyname;

