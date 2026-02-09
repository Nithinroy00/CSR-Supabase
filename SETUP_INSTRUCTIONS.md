# Complete Setup Instructions

## ⚠️ Important: Run the Complete Setup Script First

If you're getting errors like "relation does not exist", it means the tables haven't been created yet. You need to run the **complete setup script** first.

## Step-by-Step Setup

### Step 1: Run Complete Setup Script

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Click **SQL Editor** in the left sidebar
4. Click **"New query"**
5. Open the file `complete-setup.sql` from your project
6. Copy the **ENTIRE** contents
7. Paste it into the SQL Editor
8. Click **"Run"** or press `Ctrl+Enter` (Windows) / `Cmd+Enter` (Mac)

This will create:
- ✅ `users` table
- ✅ `user_files` table
- ✅ `user_data` table
- ✅ All necessary indexes
- ✅ All RLS policies
- ✅ All triggers

### Step 2: Create Storage Bucket

1. In Supabase Dashboard, click **Storage** in the left sidebar
2. Click **"New bucket"**
3. Configure:
   - **Name**: `user-files` (exact, lowercase, hyphen)
   - **Public bucket**: ✅ Check this
   - **File size limit**: Leave empty or set limit
   - **Allowed MIME types**: Leave empty
4. Click **"Create bucket"**

### Step 3: Set Up Storage Policies

1. Click on the `user-files` bucket
2. Click **"Policies"** tab
3. Click **"New Policy"**
4. Select **"For full customization"**
5. Fill in:
   - **Policy name**: `Allow all operations (development)`
   - **Allowed operation**: Select **"ALL"**
   - **Policy definition**: Type `true`
6. Click **"Review"** then **"Save policy"**

### Step 4: Verify Setup

Run this query in SQL Editor to verify everything is set up:

```sql
-- Check tables
SELECT tablename 
FROM pg_tables 
WHERE schemaname = 'public' 
  AND tablename IN ('users', 'user_files', 'user_data');

-- Check policies
SELECT tablename, policyname
FROM pg_policies
WHERE tablename IN ('users', 'user_files', 'user_data');
```

You should see:
- 3 tables: `users`, `user_files`, `user_data`
- 3 policies (one for each table)

## Troubleshooting

### Error: "relation does not exist"
- ✅ You haven't run the complete setup script yet
- ✅ Run `complete-setup.sql` first (Step 1 above)

### Error: "new row violates row-level security policy"
- ✅ Tables exist but policies are missing
- ✅ Run `fix-rls-policies.sql` to fix policies

### Error: "Bucket not found"
- ✅ Storage bucket not created yet
- ✅ Follow Step 2 above to create the bucket

### Error: "permission denied for storage"
- ✅ Storage policies not set up
- ✅ Follow Step 3 above to create storage policies

## Quick Reference

| File | Purpose | When to Use |
|------|---------|-------------|
| `complete-setup.sql` | Creates all tables and policies | **First time setup** |
| `fix-rls-policies.sql` | Fixes RLS policies only | When getting RLS errors (tables already exist) |
| `supabase-setup.sql` | Original setup script | Alternative to complete-setup.sql |

## What Each Script Does

### complete-setup.sql
- Creates all 3 tables (`users`, `user_files`, `user_data`)
- Creates all indexes
- Enables RLS on all tables
- Creates all policies
- Creates all triggers
- **Use this for first-time setup**

### fix-rls-policies.sql
- Only fixes RLS policies
- Assumes tables already exist
- **Use this if tables exist but policies are missing**

### supabase-setup.sql
- Original setup script
- Same as complete-setup.sql but may have conflicts if run multiple times
- **Use complete-setup.sql instead**

## Next Steps

After running the complete setup:

1. ✅ Test creating a user in your app
2. ✅ Test uploading a file
3. ✅ Test adding custom data
4. ✅ Everything should work!

If you still get errors, check the error message and refer to the troubleshooting section above.

