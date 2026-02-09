# How to Fix "new row violates row-level security policy" Error

## Quick Fix (Recommended)

### Step 1: Run the Fix Script

1. Go to your Supabase Dashboard: [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Select your project
3. Click **SQL Editor** in the left sidebar
4. Click **"New query"**
5. Copy and paste the entire contents of `fix-rls-policies.sql`
6. Click **"Run"** or press `Ctrl+Enter` (Windows) / `Cmd+Enter` (Mac)

This will:
- Remove any conflicting policies
- Create fresh policies that allow all operations
- Verify the policies were created

### Step 2: Test

1. Go back to your app
2. Try the operation that was failing (upload file, add data, create user)
3. The error should be gone!

---

## Alternative: Manual Fix

If the script doesn't work, you can fix each table manually:

### Fix Users Table

1. Go to **SQL Editor** in Supabase
2. Run this SQL:

```sql
-- Drop existing policy
DROP POLICY IF EXISTS "Allow all operations for development" ON users;

-- Create new policy
CREATE POLICY "Allow all operations for development" ON users
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

### Fix User Files Table

```sql
-- Drop existing policy
DROP POLICY IF EXISTS "Allow all operations for development" ON user_files;

-- Create new policy
CREATE POLICY "Allow all operations for development" ON user_files
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

### Fix User Data Table

```sql
-- Drop existing policy
DROP POLICY IF EXISTS "Allow all operations for development" ON user_data;

-- Create new policy
CREATE POLICY "Allow all operations for development" ON user_data
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

---

## What This Error Means

The error "new row violates row-level security policy" occurs when:

1. **Row Level Security (RLS) is enabled** on a table
2. **No policy exists** that allows the operation (INSERT, UPDATE, DELETE, SELECT)
3. **The policy exists but doesn't match** the current operation

In your case, RLS is enabled on:
- `users` table
- `user_files` table  
- `user_data` table

The fix creates policies that allow **all operations** (SELECT, INSERT, UPDATE, DELETE) for development purposes.

---

## Verify Policies Are Working

After running the fix, you can verify policies exist:

1. Go to **SQL Editor** in Supabase
2. Run this query:

```sql
-- Check all policies
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE tablename IN ('users', 'user_files', 'user_data')
ORDER BY tablename, policyname;
```

You should see policies for all three tables.

---

## Common Issues

### Issue: "Policy already exists"
- **Solution**: The fix script uses `DROP POLICY IF EXISTS` which handles this automatically
- If you still get this error, manually drop the policy first, then create it again

### Issue: "Permission denied"
- **Solution**: Make sure you're using the SQL Editor with proper permissions
- Try running the SQL as the database owner

### Issue: Still getting errors after fix
- **Solution**: 
  1. Check which table is causing the error (look at the error message)
  2. Verify RLS is enabled: `SELECT tablename, rowsecurity FROM pg_tables WHERE tablename IN ('users', 'user_files', 'user_data');`
  3. Verify policies exist (use the verification query above)
  4. Try refreshing your app and clearing browser cache

---

## Understanding the Policy

The policy we're creating:

```sql
CREATE POLICY "Allow all operations for development" ON table_name
  FOR ALL              -- Applies to all operations (SELECT, INSERT, UPDATE, DELETE)
  USING (true)         -- Allows reading all rows
  WITH CHECK (true);   -- Allows inserting/updating all rows
```

- `FOR ALL` = applies to all operations
- `USING (true)` = allows reading any row
- `WITH CHECK (true)` = allows inserting/updating any row

⚠️ **Warning**: This is a permissive policy for development only. For production, you should create more restrictive policies based on user authentication.

---

## Still Having Issues?

If you're still getting errors:

1. **Check the exact error message** - it will tell you which table is causing the issue
2. **Check browser console** - look for more detailed error information
3. **Verify table exists** - make sure you've run the `supabase-setup.sql` script
4. **Check Supabase logs** - go to Logs in Supabase dashboard to see detailed errors

---

## Production Considerations

For production, you should replace these permissive policies with secure ones:

```sql
-- Example: Only allow users to access their own data
CREATE POLICY "Users can only access their own data" ON user_files
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```

This requires implementing Supabase Authentication first.

