import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://nspqtvgnzfzisqzwxqke.supabase.co"
const supabaseAnonKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5zcHF0dmduemZ6aXNxend4cWtlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMyMDU3MDIsImV4cCI6MjA3ODc4MTcwMn0.nI_oH851NbxVlch8W7M-d3WvJ1IXNjY2Jo2YsU-T5Pc"

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// User type definition
export interface User {
  id: string
  name: string
  email: string
  phone?: string
  created_at?: string
  updated_at?: string
}

