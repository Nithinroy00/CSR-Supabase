'use client'

import { User } from '@/lib/supabase'
import Link from 'next/link'

interface UserTableProps {
  users: User[]
  onEdit: (user: User) => void
  onDelete: (id: string) => void
}

export default function UserTable({ users, onEdit, onDelete }: UserTableProps) {
  if (users.length === 0) {
    return (
      <div className="empty-state">
        <p>No users found</p>
        <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
          Click "Add New User" to get started
        </p>
      </div>
    )
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone || '-'}</td>
              <td>
                {user.created_at
                  ? new Date(user.created_at).toLocaleDateString()
                  : '-'}
              </td>
              <td>
                <div className="actions">
                  <Link
                    href={`/users/${user.id}`}
                    className="btn btn-primary btn-sm"
                    style={{ textDecoration: 'none', display: 'inline-block' }}
                  >
                    View
                  </Link>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onEdit(user)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(user.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

