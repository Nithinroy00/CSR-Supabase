-- Fix Row Level Security Policies
-- Run this in your Supabase SQL Editor to fix RLS policy errors
-- 
-- ⚠️ IMPORTANT: This script assumes tables already exist!
-- If you get "relation does not exist" errors, run complete-setup.sql first

-- ============================================
-- FIX USERS TABLE POLICIES
-- ============================================

-- Drop existing policy if it exists (to avoid conflicts)
DROP POLICY IF EXISTS "Allow all operations for development" ON users;

-- Create new policy for users table
CREATE POLICY "Allow all operations for development" ON users
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- ============================================
-- FIX USER_FILES TABLE POLICIES
-- ============================================

-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Allow all operations for development" ON user_files;

-- Create new policy for user_files table
CREATE POLICY "Allow all operations for development" ON user_files
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- ============================================
-- FIX USER_DATA TABLE POLICIES
-- ============================================

-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Allow all operations for development" ON user_data;

-- Create new policy for user_data table
CREATE POLICY "Allow all operations for development" ON user_data
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- ============================================
-- VERIFY POLICIES ARE CREATED
-- ============================================

-- Check policies on users table
SELECT * FROM pg_policies WHERE tablename = 'users';

-- Check policies on user_files table
SELECT * FROM pg_policies WHERE tablename = 'user_files';

-- Check policies on user_data table
SELECT * FROM pg_policies WHERE tablename = 'user_data';

