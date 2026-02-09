'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { supabase, User } from '@/lib/supabase'
import Link from 'next/link'

interface UserFile {
  id: string
  user_id: string
  file_name: string
  file_path: string
  file_size: number
  file_type: string
  description?: string
  created_at: string
}

interface UserData {
  id: string
  user_id: string
  data_key: string
  data_value: string
  created_at: string
  updated_at: string
}

export default function UserDetailPage() {
  const params = useParams()
  const router = useRouter()
  const userId = params.id as string

  const [user, setUser] = useState<User | null>(null)
  const [files, setFiles] = useState<UserFile[]>([])
  const [userData, setUserData] = useState<UserData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [activeTab, setActiveTab] = useState<'files' | 'data'>('files')
  
  // Form states
  const [fileDescription, setFileDescription] = useState('')
  const [dataKey, setDataKey] = useState('')
  const [dataValue, setDataValue] = useState('')

  // Fetch user details
  const fetchUser = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single()

      if (fetchError) throw fetchError
      setUser(data)
    } catch (err: any) {
      setError(err.message || 'Failed to fetch user')
    }
  }

  // Fetch user files
  const fetchFiles = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('user_files')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError
      setFiles(data || [])
    } catch (err: any) {
      console.error('Error fetching files:', err)
    }
  }

  // Fetch user data
  const fetchUserData = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('user_data')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError
      setUserData(data || [])
    } catch (err: any) {
      console.error('Error fetching user data:', err)
    }
  }

  useEffect(() => {
    if (userId) {
      Promise.all([fetchUser(), fetchFiles(), fetchUserData()]).finally(() => {
        setLoading(false)
      })
    }
  }, [userId])

  // Handle file upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setUploading(true)
      setError(null)

      // Upload file to Supabase Storage
      const fileExt = file.name.split('.').pop()
      const fileName = `${userId}/${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`
      
      const { error: uploadError } = await supabase.storage
        .from('user-files')
        .upload(fileName, file)

      if (uploadError) throw uploadError

      // Save file metadata to database
      const { error: insertError } = await supabase
        .from('user_files')
        .insert([
          {
            user_id: userId,
            file_name: file.name,
            file_path: fileName,
            file_size: file.size,
            file_type: file.type,
            description: fileDescription || null,
          },
        ])

      if (insertError) throw insertError

      setFileDescription('')
      e.target.value = '' // Reset file input
      await fetchFiles()
    } catch (err: any) {
      setError(err.message || 'Failed to upload file')
    } finally {
      setUploading(false)
    }
  }

  // Handle file download
  const handleFileDownload = async (file: UserFile) => {
    try {
      const { data, error: downloadError } = await supabase.storage
        .from('user-files')
        .download(file.file_path)

      if (downloadError) throw downloadError

      // Create download link
      const url = URL.createObjectURL(data)
      const a = document.createElement('a')
      a.href = url
      a.download = file.file_name
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (err: any) {
      setError(err.message || 'Failed to download file')
    }
  }

  // Handle file delete
  const handleFileDelete = async (file: UserFile) => {
    if (!confirm('Are you sure you want to delete this file?')) return

    try {
      // Delete from storage
      const { error: deleteError } = await supabase.storage
        .from('user-files')
        .remove([file.file_path])

      if (deleteError) throw deleteError

      // Delete from database
      const { error: dbError } = await supabase
        .from('user_files')
        .delete()
        .eq('id', file.id)

      if (dbError) throw dbError

      await fetchFiles()
    } catch (err: any) {
      setError(err.message || 'Failed to delete file')
    }
  }

  // Handle add data
  const handleAddData = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!dataKey.trim() || !dataValue.trim()) {
      setError('Key and Value are required')
      return
    }

    try {
      setError(null)

      // Check if key already exists
      const existingData = userData.find((d) => d.data_key === dataKey)
      
      if (existingData) {
        // Update existing
        const { error: updateError } = await supabase
          .from('user_data')
          .update({ data_value: dataValue })
          .eq('id', existingData.id)

        if (updateError) throw updateError
      } else {
        // Insert new
        const { error: insertError } = await supabase
          .from('user_data')
          .insert([
            {
              user_id: userId,
              data_key: dataKey,
              data_value: dataValue,
            },
          ])

        if (insertError) throw insertError
      }

      setDataKey('')
      setDataValue('')
      await fetchUserData()
    } catch (err: any) {
      setError(err.message || 'Failed to save data')
    }
  }

  // Handle delete data
  const handleDeleteData = async (id: string) => {
    if (!confirm('Are you sure you want to delete this data?')) return

    try {
      const { error: deleteError } = await supabase
        .from('user_data')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError

      await fetchUserData()
    } catch (err: any) {
      setError(err.message || 'Failed to delete data')
    }
  }

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading user details...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="container">
        <div className="error">User not found</div>
        <Link href="/" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block' }}>
          Back to Dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="user-header">
        <div>
          <Link href="/" className="back-link">← Back to Dashboard</Link>
          <h1>{user.name}</h1>
          <p className="user-info">
            <span>📧 {user.email}</span>
            {user.phone && <span>📞 {user.phone}</span>}
          </p>
        </div>
      </div>

      {error && (
        <div className="error">{error}</div>
      )}

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'files' ? 'active' : ''}`}
          onClick={() => setActiveTab('files')}
        >
          📁 Files ({files.length})
        </button>
        <button
          className={`tab ${activeTab === 'data' ? 'active' : ''}`}
          onClick={() => setActiveTab('data')}
        >
          💾 Data ({userData.length})
        </button>
      </div>

      {activeTab === 'files' && (
        <div className="content-section">
          <div className="section-header">
            <h2>Files</h2>
          </div>

          <div className="upload-section">
            <div className="form-group">
              <label htmlFor="file-upload">Upload File</label>
              <input
                type="file"
                id="file-upload"
                onChange={handleFileUpload}
                disabled={uploading}
                style={{ marginBottom: '0.5rem' }}
              />
              <input
                type="text"
                placeholder="File description (optional)"
                value={fileDescription}
                onChange={(e) => setFileDescription(e.target.value)}
                className="form-input"
              />
            </div>
            {uploading && <p className="upload-status">Uploading...</p>}
          </div>

          {files.length === 0 ? (
            <div className="empty-state">
              <p>No files uploaded yet</p>
            </div>
          ) : (
            <div className="files-grid">
              {files.map((file) => (
                <div key={file.id} className="file-card">
                  <div className="file-icon">📄</div>
                  <div className="file-info">
                    <h3>{file.file_name}</h3>
                    <p>{formatFileSize(file.file_size)}</p>
                    {file.description && <p className="file-description">{file.description}</p>}
                    <p className="file-date">
                      {new Date(file.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="file-actions">
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleFileDownload(file)}
                    >
                      Download
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleFileDelete(file)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'data' && (
        <div className="content-section">
          <div className="section-header">
            <h2>Custom Data</h2>
          </div>

          <form onSubmit={handleAddData} className="data-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="data-key">Key</label>
                <input
                  type="text"
                  id="data-key"
                  value={dataKey}
                  onChange={(e) => setDataKey(e.target.value)}
                  placeholder="e.g., notes, preferences"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="data-value">Value</label>
                <input
                  type="text"
                  id="data-value"
                  value={dataValue}
                  onChange={(e) => setDataValue(e.target.value)}
                  placeholder="Enter value"
                  required
                />
              </div>
              <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button type="submit" className="btn btn-primary">
                  Add/Update
                </button>
              </div>
            </div>
          </form>

          {userData.length === 0 ? (
            <div className="empty-state">
              <p>No custom data stored yet</p>
            </div>
          ) : (
            <div className="data-table-container">
              <table>
                <thead>
                  <tr>
                    <th>Key</th>
                    <th>Value</th>
                    <th>Updated</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {userData.map((data) => (
                    <tr key={data.id}>
                      <td><strong>{data.data_key}</strong></td>
                      <td>{data.data_value}</td>
                      <td>{new Date(data.updated_at).toLocaleString()}</td>
                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDeleteData(data.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

