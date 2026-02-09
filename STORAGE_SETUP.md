# Supabase Storage Setup

To enable file uploads for users, you need to create a storage bucket in Supabase.

## ⚠️ IMPORTANT: Bucket Name Must Be Exact

The bucket name must be exactly: **`user-files`** (lowercase, with hyphen)

## Steps to Set Up Storage

### Step 1: Create the Bucket

1. Go to your Supabase project dashboard: [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Select your project
3. Navigate to **Storage** in the left sidebar (folder icon 📁)
4. Click **"New bucket"** button (usually green, top right)
5. Configure the bucket:
   - **Name**: `user-files` ⚠️ **Must be exactly this name**
   - **Public bucket**: ✅ **CHECK THIS BOX** (required for downloads to work)
   - **File size limit**: 
     - Leave empty for no limit, OR
     - Set to `52428800` for 50MB limit
   - **Allowed MIME types**: 
     - Leave **EMPTY** to allow all file types, OR
     - Specify: `image/*,application/pdf,text/*,application/*`

6. Click **"Create bucket"** or **"Save"**

### Step 2: Set Up Policies (REQUIRED)

**You MUST set up policies or you'll get permission errors!**

#### Quick Setup (Recommended for Development):

1. Click on the `user-files` bucket you just created
2. Click the **"Policies"** tab
3. Click **"New Policy"**
4. Select **"For full customization"** or **"Custom policy"**
5. Fill in:
   - **Policy name**: `Allow all operations (development)`
   - **Allowed operation**: Select **"ALL"** from dropdown
   - **Policy definition**: Type exactly: `true`
6. Click **"Review"** then **"Save policy"**

✅ **That's it!** This single policy allows all operations (upload, download, delete).

## Alternative: Individual Policies (More Granular Control)

If you prefer separate policies for each operation:

### Policy 1: Allow Upload
1. Click **"New Policy"**
2. **Policy name**: `Allow uploads`
3. **Allowed operation**: `INSERT`
4. **Policy definition**: `true`
5. Save

### Policy 2: Allow Read
1. Click **"New Policy"**
2. **Policy name**: `Allow reads`
3. **Allowed operation**: `SELECT`
4. **Policy definition**: `true`
5. Save

### Policy 3: Allow Delete
1. Click **"New Policy"**
2. **Policy name**: `Allow deletes`
3. **Allowed operation**: `DELETE`
4. **Policy definition**: `true`
5. Save

## Troubleshooting

### "Bucket not found" Error
- ✅ Verify bucket name is exactly `user-files` (lowercase, hyphen)
- ✅ Check you're in the correct Supabase project
- ✅ Refresh the page and try again

### "new row violates row-level security policy" Error
- ✅ You haven't set up storage policies yet
- ✅ Go to Step 2 above and create the policy
- ✅ Make sure policy allows the operation you're trying (INSERT, SELECT, DELETE)

### Files Upload But Can't Download
- ✅ Make sure bucket is set to **Public**
- ✅ Verify SELECT/READ policy exists

## Testing

After setup:
1. Go to your app
2. Navigate to a user's detail page
3. Try uploading a file
4. If successful, try downloading it

## Security Warning

⚠️ **Development Only**: The `true` policy allows anyone to upload, read, and delete files. 

**For Production**:
- Implement user authentication
- Create policies that verify user ownership
- Use proper Row Level Security (RLS)
- Restrict access based on user permissions

See `BUCKET_SETUP_GUIDE.md` for more detailed instructions.

