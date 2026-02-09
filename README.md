# User Management Dashboard with Supabase

A full-stack user management application built with Next.js, React, and Supabase. This application provides a complete CRUD (Create, Read, Update, Delete) interface for managing users with client-side rendering.

## Features

- ✅ **Full CRUD Operations**: Create, read, update, and delete users
- ✅ **Real-time Dashboard**: View all users in a beautiful table interface
- ✅ **Individual User Pages**: Dedicated page for each user with file and data storage
- ✅ **File Upload & Management**: Upload, view, download, and delete files for each user
- ✅ **Custom Data Storage**: Store key-value data for each user
- ✅ **Supabase Backend**: Secure and scalable database backend with file storage
- ✅ **Client-Side Rendering**: Fast, responsive user experience
- ✅ **Modern UI**: Clean and intuitive interface with tabbed navigation
- ✅ **TypeScript**: Type-safe codebase

## Prerequisites

- Node.js 18+ installed
- A Supabase account and project

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Go to [Supabase](https://supabase.com) and create a new project
2. In your Supabase dashboard, go to SQL Editor
3. Run the SQL script from `supabase-setup.sql` to create all necessary tables:
   - `users` table for user information
   - `user_files` table for file metadata
   - `user_data` table for custom key-value data

   Or copy and paste the entire contents of `supabase-setup.sql` into the SQL Editor and run it.

4. **Set up Storage Bucket** (for file uploads):
   - Go to **Storage** in your Supabase dashboard
   - Click **New bucket**
   - Name it: `user-files`
   - Make it **Public** (check the checkbox)
   - Click **Create bucket**
   - See `STORAGE_SETUP.md` for detailed storage policy setup

5. Go to Settings > API in your Supabase dashboard
6. Copy your Project URL and anon/public key

### 3. Configure Environment Variables

1. Copy `.env.local.example` to `.env.local`:
```bash
cp .env.local.example .env.local
```

2. Open `.env.local` and add your Supabase credentials:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the dashboard.

## Project Structure

```
csr-s/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Main dashboard page
│   ├── globals.css             # Global styles
│   └── users/
│       └── [id]/
│           └── page.tsx        # Individual user detail page
├── components/
│   ├── UserForm.tsx            # Form for creating/editing users
│   └── UserTable.tsx           # Table component for displaying users
├── lib/
│   └── supabase.ts             # Supabase client configuration
├── supabase-setup.sql          # Database setup script
├── STORAGE_SETUP.md            # Storage bucket setup instructions
├── .env.local.example          # Environment variables template
├── package.json                # Dependencies
└── README.md                   # This file
```

## Usage

### Creating a User
1. Click the "Add New User" button
2. Fill in the form (Name and Email are required)
3. Click "Create User"

### Editing a User
1. Click the "Edit" button next to any user
2. Modify the information
3. Click "Update User"

### Deleting a User
1. Click the "Delete" button next to any user
2. Confirm the deletion

### Viewing User Details
1. Click the "View" button next to any user
2. You'll be taken to the user's detail page where you can:
   - **Upload Files**: Upload files with optional descriptions
   - **Manage Files**: View, download, or delete uploaded files
   - **Store Custom Data**: Add key-value pairs to store custom information
   - **Manage Data**: Update or delete stored data entries

### Uploading Files for a User
1. Navigate to a user's detail page
2. Click on the "Files" tab
3. Click "Choose File" and select a file
4. Optionally add a description
5. The file will be uploaded to Supabase Storage

### Storing Custom Data
1. Navigate to a user's detail page
2. Click on the "Data" tab
3. Enter a key and value
4. Click "Add/Update"
5. If the key already exists, it will be updated; otherwise, a new entry will be created

## Technologies Used

- **Next.js 14**: React framework with App Router
- **React 18**: UI library
- **TypeScript**: Type safety
- **Supabase**: Backend as a service (database, authentication, real-time)
- **CSS**: Custom styling

## Security Notes

- The current setup uses a permissive RLS policy for development
- For production, implement proper Row Level Security policies
- Consider adding authentication for user access control
- Validate and sanitize all user inputs

## License

MIT

