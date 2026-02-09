# Complete Guide: Creating Supabase Storage Bucket

## Step-by-Step Instructions

### Step 1: Access Your Supabase Dashboard

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in to your account
3. Select your project (the one with URL: `https://nspqtvgnzfzisqzwxqke.supabase.co`)

### Step 2: Navigate to Storage

1. In the left sidebar, click on **Storage** (it has a folder icon 📁)
2. You'll see a page that says "Create a new bucket" or shows existing buckets

### Step 3: Create the Bucket

1. Click the **"New bucket"** button (usually a green button in the top right)
2. A modal/form will appear with the following fields:

#### Bucket Configuration:

- **Name**: Enter exactly: `user-files`
  - ⚠️ **Important**: The name must be exactly `user-files` (lowercase, with hyphen)
  - This matches what the code expects

- **Public bucket**: ✅ **CHECK THIS BOX**
  - This allows files to be accessed and downloaded
  - Required for the app to work properly

- **File size limit**: 
  - You can leave it empty (no limit) or set a limit like `52428800` (50MB)
  - For testing, you can leave it empty

- **Allowed MIME types**: 
  - Leave this **EMPTY** to allow all file types
  - Or specify types like: `image/*,application/pdf,text/*,application/*`

3. Click **"Create bucket"** or **"Save"**

### Step 4: Set Up Storage Policies (CRITICAL)

After creating the bucket, you **MUST** set up policies, otherwise you'll get permission errors.

#### Option A: Simple Development Policy (Easiest - Recommended for Testing)

1. Click on the `user-files` bucket you just created
2. Click on the **"Policies"** tab
3. Click **"New Policy"**
4. Choose **"For full customization"** or **"Custom policy"**
5. Fill in:
   - **Policy name**: `Allow all operations (development)`
   - **Allowed operation**: Select **"ALL"** from the dropdown
   - **Policy definition**: Type exactly: `true`
6. Click **"Review"** then **"Save policy"**

#### Option B: Individual Policies (More Secure)

If you want separate policies for each operation:

**Policy 1: Allow Uploads**
- Policy name: `Allow uploads`
- Allowed operation: `INSERT`
- Policy definition: `true`

**Policy 2: Allow Reads**
- Policy name: `Allow reads`
- Allowed operation: `SELECT`
- Policy definition: `true`

**Policy 3: Allow Deletes**
- Policy name: `Allow deletes`
- Allowed operation: `DELETE`
- Policy definition: `true`

### Step 5: Verify the Setup

1. Go back to your app
2. Try uploading a file
3. The error should be gone!

## Troubleshooting

### Error: "Bucket not found"
- ✅ Make sure the bucket name is exactly `user-files` (lowercase, with hyphen)
- ✅ Check that you're in the correct Supabase project

### Error: "new row violates row-level security policy"
- ✅ You need to set up storage policies (Step 4 above)
- ✅ Make sure the policy allows the operation you're trying to perform

### Error: "The resource already exists"
- The bucket already exists with that name
- You can either use the existing bucket or delete it and create a new one

### Files upload but can't be downloaded
- ✅ Make sure the bucket is set to **Public**
- ✅ Check that the SELECT/READ policy is set up

## Visual Guide

```
Supabase Dashboard
├── Storage (left sidebar)
    ├── New bucket button
    │   ├── Name: user-files
    │   ├── Public bucket: ✅ (checked)
    │   ├── File size limit: (optional)
    │   └── Allowed MIME types: (leave empty)
    │
    └── user-files bucket
        ├── Files tab (shows uploaded files)
        └── Policies tab
            └── New Policy
                ├── Policy name: Allow all operations
                ├── Allowed operation: ALL
                └── Policy definition: true
```

## Quick Setup Checklist

- [ ] Created bucket named `user-files`
- [ ] Made bucket public (checked the box)
- [ ] Created at least one policy allowing operations
- [ ] Tested file upload in the app
- [ ] Verified file download works

## Security Note

⚠️ **For Development**: The simple policy (`true`) allows anyone to upload, read, and delete files. This is fine for development but **NOT for production**.

**For Production**, you should:
- Implement user authentication
- Create policies that check user permissions
- Use Row Level Security (RLS) properly
- Restrict file access based on user ownership

## Need Help?

If you're still having issues:
1. Check the browser console for detailed error messages
2. Verify you're using the correct Supabase project
3. Make sure your Supabase URL and keys are correct in `lib/supabase.ts`
4. Check that the bucket name matches exactly: `user-files`

