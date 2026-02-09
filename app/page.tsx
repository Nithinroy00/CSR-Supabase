'use client'

import { useState, useEffect } from 'react'
import { supabase, User } from '@/lib/supabase'
import UserForm from '@/components/UserForm'
import UserTable from '@/components/UserTable'

export default function Dashboard() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError(null)
      const { data, error: fetchError } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError

      setUsers(data || [])
    } catch (err: any) {
      setError(err.message || 'Failed to fetch users')
      console.error('Error fetching users:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  // Handle create/update
  const handleSave = async (userData: Omit<User, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      setError(null)
      setMessage(null)

      if (editingUser) {
        // Update existing user
        const { error: updateError } = await supabase
          .from('users')
          .update({
            ...userData,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingUser.id)

        if (updateError) throw updateError
        setMessage({ type: 'success', text: 'User updated successfully!' })
      } else {
        // Create new user
        const { error: insertError } = await supabase
          .from('users')
          .insert([userData])

        if (insertError) throw insertError
        setMessage({ type: 'success', text: 'User created successfully!' })
      }

      setShowModal(false)
      setEditingUser(null)
      await fetchUsers()

      // Clear message after 3 seconds
      setTimeout(() => setMessage(null), 3000)
    } catch (err: any) {
      setError(err.message || 'Failed to save user')
      setMessage({ type: 'error', text: err.message || 'Failed to save user' })
    }
  }

  // Handle delete
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return

    try {
      setError(null)
      setMessage(null)

      const { error: deleteError } = await supabase
        .from('users')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError

      setMessage({ type: 'success', text: 'User deleted successfully!' })
      await fetchUsers()

      // Clear message after 3 seconds
      setTimeout(() => setMessage(null), 3000)
    } catch (err: any) {
      setError(err.message || 'Failed to delete user')
      setMessage({ type: 'error', text: err.message || 'Failed to delete user' })
    }
  }

  // Handle edit
  const handleEdit = (user: User) => {
    setEditingUser(user)
    setShowModal(true)
  }

  // Handle new user
  const handleNewUser = () => {
    setEditingUser(null)
    setShowModal(true)
  }

  // Close modal
  const handleCloseModal = () => {
    setShowModal(false)
    setEditingUser(null)
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Devtechai</h1>
        <p>Dashboard for developers</p>
      </div>

      {message && (
        <div className={message.type === 'success' ? 'success' : 'error'}>
          {message.text}
        </div>
      )}

      {error && !message && (
        <div className="error">
          {error}
        </div>
      )}

      <div className="stats">
        <div className="stat-card">
          <h3>Total Developer</h3>
          <p>{users.length}</p>
        </div>
        <div className="stat-card">
          <h3>Active Developer</h3>
          <p>{users.length}</p>
        </div>
      </div>

      <div className="main-content">
        <div className="users-section">
          <div className="section-header">
            <h2>Users</h2>
            <button className="btn btn-primary" onClick={handleNewUser}>
              + Add New Developer
            </button>
          </div>

          {loading ? (
            <div className="loading">Loading Developers...</div>
          ) : (
            <UserTable
              users={users}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>

      {showModal && (
        <UserForm
          user={editingUser}
          onSave={handleSave}
          onCancel={handleCloseModal}
        />
      )}
    </div>
  )
}

