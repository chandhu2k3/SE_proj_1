'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL, Role } from '@/lib/constants';

export default function UsersPage() {
  const { token, role } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [schools, setSchools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: Role.STUDENT,
    schoolId: '',
    isActive: true
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [schoolFilter, setSchoolFilter] = useState('');

  const isSuperAdmin = role === 'SUPER_ADMIN';
  const isAdmin = role === 'ADMIN';
  const [user, setUser] = useState<any>(null);

  const fetchData = async () => {
    if (!token) {
      console.log('No token found, skipping fetch');
      return;
    }
    
    try {
      console.log(`Fetching from: ${API_BASE_URL}/users/me`);
      const meRes = await fetch(`${API_BASE_URL}/users/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!meRes.ok) {
        const errorText = await meRes.text();
        throw new Error(`Failed to fetch /me: ${meRes.status} ${errorText}`);
      }
      
      const me = await meRes.json();
      setUser(me);
      console.log('Current user identity:', me);
      
      const queryParams = isSuperAdmin ? '' : `?schoolId=${me.schoolId || ''}`;
      console.log(`Fetching user list: ${API_BASE_URL}/users${queryParams}`);
      
      const listRes = await fetch(`${API_BASE_URL}/users${queryParams}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (listRes.ok) {
        const data = await listRes.json();
        setUsers(data);
      } else {
        console.error('Failed to fetch user list:', listRes.status);
      }

      if (isSuperAdmin) {
        const schoolRes = await fetch(`${API_BASE_URL}/schools`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (schoolRes.ok) {
          const schoolData = await schoolRes.json();
          setSchools(schoolData);
        }
      } else if (isAdmin && me.schoolId) {
        const schoolRes = await fetch(`${API_BASE_URL}/schools/${me.schoolId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (schoolRes.ok) {
          const schoolData = await schoolRes.json();
          setSchools([schoolData]); // Store current school in the schools array
        }
      }

      setLoading(false);
    } catch (err: any) {
      console.error('Fetch Error in UsersPage:', err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token, role]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingId 
        ? `${API_BASE_URL}/users/${editingId}`
        : `${API_BASE_URL}/auth/register`;
      
      const method = editingId ? 'PUT' : 'POST';
      
      const payload = { ...formData };
      if (editingId) delete (payload as any).password;

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setShowForm(false);
        setEditingId(null);
        setFormData({ email: '', password: '', firstName: '', lastName: '', role: Role.STUDENT, schoolId: '', isActive: true });
        fetchData();
      } else {
        const err = await response.json();
        alert(err.message || 'Failed to save user');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (user: any) => {
    setEditingId(user.id);
    setFormData({
      email: user.email,
      password: '',
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      schoolId: user.schoolId || '',
      isActive: user.isActive
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Filter Logic
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRole = !roleFilter || user.role === roleFilter;
    const matchesSchool = !schoolFilter || user.schoolId === schoolFilter;

    return matchesSearch && matchesRole && matchesSchool;
  });

  if (loading) return <div style={{ padding: '2rem' }}>Loading...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1>User Management</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage and monitor platform users across all schools</p>
        </div>
        {(isSuperAdmin || isAdmin) && (
          <button 
            onClick={() => {
              if (showForm) {
                setEditingId(null);
                setFormData({ email: '', password: '', firstName: '', lastName: '', role: Role.STUDENT, schoolId: '', isActive: true });
              } else if (isAdmin && user?.schoolId) {
                setFormData(prev => ({ ...prev, schoolId: user.schoolId }));
              }
              setShowForm(!showForm);
            }}
            className={showForm ? "btn btn-secondary" : "btn btn-primary"}
          >
            {showForm ? 'Cancel' : 'Add New User'}
          </button>
        )}
      </div>

      {/* Filters Bar */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        marginBottom: '2rem', 
        padding: '1.25rem', 
        backgroundColor: 'white', 
        borderRadius: '1rem', 
        border: '1px solid var(--card-border)',
        flexWrap: 'wrap'
      }}>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <input 
            type="text" 
            placeholder="Search by name or email..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', padding: '0.6rem 1rem', borderRadius: '0.5rem', border: '1px solid var(--input-border)', outline: 'none' }}
          />
        </div>
        <select 
          value={roleFilter} 
          onChange={(e) => setRoleFilter(e.target.value)}
          style={{ padding: '0.6rem 1rem', borderRadius: '0.5rem', border: '1px solid var(--input-border)', outline: 'none', minWidth: '150px' }}
        >
          <option value="">All Roles</option>
          <option value={Role.SUPER_ADMIN}>Super Admin</option>
          <option value={Role.ADMIN}>Admin</option>
          <option value={Role.TEACHER}>Teacher</option>
          <option value={Role.STUDENT}>Student</option>
        </select>
        {isSuperAdmin && (
          <select 
            value={schoolFilter} 
            onChange={(e) => setSchoolFilter(e.target.value)}
            style={{ padding: '0.6rem 1rem', borderRadius: '0.5rem', border: '1px solid var(--input-border)', outline: 'none', minWidth: '200px' }}
          >
            <option value="">All Schools</option>
            {schools.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        )}
        <button 
          onClick={() => { setSearchQuery(''); setRoleFilter(''); setSchoolFilter(''); }}
          className="btn btn-secondary btn-sm"
        >
          Clear Filters
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', padding: '2rem', border: '1px solid var(--card-border)', borderRadius: '1rem', maxWidth: '500px', backgroundColor: 'white' }}>
          <h3>{editingId ? 'Edit User' : 'Create New User'}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
            {editingId ? 'Update user profile details' : 'Register a new user to the platform'}
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <input type="text" placeholder="First Name" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} required style={{ padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid #ccc' }} />
            <input type="text" placeholder="Last Name" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} required style={{ padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid #ccc' }} />
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <input type="email" placeholder="Email Address" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required disabled={!!editingId} style={{ width: '100%', padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid #ccc', backgroundColor: editingId ? '#f0f0f0' : 'white' }} />
          </div>
          
          {!editingId && (
            <div style={{ marginBottom: '1rem' }}>
              <input type="password" placeholder="Password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required style={{ width: '100%', padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid #ccc' }} />
            </div>
          )}
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value as Role})} style={{ padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid #ccc' }}>
              {isSuperAdmin && <option value={Role.SUPER_ADMIN}>Super Admin</option>}
              <option value={Role.ADMIN}>Admin</option>
              <option value={Role.TEACHER}>Teacher</option>
              <option value={Role.STUDENT}>Student</option>
            </select>
            
            {isSuperAdmin ? (
              <select value={formData.schoolId} onChange={e => setFormData({...formData, schoolId: e.target.value})} required style={{ padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid #ccc' }}>
                <option value="">Select School</option>
                {schools.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            ) : (
              <input 
                type="text" 
                value={schools.find(s => s.id === (user?.schoolId))?.name || user?.schoolId || ''} 
                disabled 
                placeholder="School Name"
                style={{ padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid #ccc', backgroundColor: '#f1f5f9', color: '#64748b' }} 
              />
            )}
          </div>

          <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input 
              type="checkbox" 
              id="isActive"
              checked={formData.isActive} 
              onChange={e => setFormData({...formData, isActive: e.target.checked})}
              style={{ width: '1.25rem', height: '1.25rem', cursor: 'pointer' }}
            />
            <label htmlFor="isActive" style={{ fontSize: '0.875rem', fontWeight: '500', cursor: 'pointer' }}>Active Account</label>
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            {editingId ? 'Update User' : 'Save User'}
          </button>
        </form>
      )}

      <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid var(--card-border)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--card-border)' }}>
              <th style={{ padding: '1rem', textAlign: 'left' }}>User Name</th>
              <th style={{ padding: '1rem', textAlign: 'left' }}>Email</th>
              <th style={{ padding: '1rem', textAlign: 'left' }}>Role</th>
              <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
              {(isSuperAdmin || isAdmin) && <th style={{ padding: '1rem', textAlign: 'left' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? filteredUsers.map(user => (
              <tr key={user.id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                <td style={{ padding: '1rem' }}>
                  <div style={{ fontWeight: '600' }}>{user.firstName} {user.lastName}</div>
                </td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{user.email}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '1rem', 
                    fontSize: '0.75rem', 
                    fontWeight: '700',
                    backgroundColor: user.role === 'SUPER_ADMIN' ? '#e0e7ff' : '#f1f5f9',
                    color: user.role === 'SUPER_ADMIN' ? '#4338ca' : '#475569'
                  }}>
                    {user.role}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    color: user.isActive ? 'var(--success)' : 'var(--error)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: user.isActive ? 'var(--success)' : 'var(--error)' }}></span>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                {(isSuperAdmin || isAdmin) && (
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => handleEdit(user)} className="btn btn-secondary btn-sm">Edit</button>
                      <button onClick={() => handleDelete(user.id)} className="btn btn-danger btn-sm">Delete</button>
                    </div>
                  </td>
                )}
              </tr>
            )) : (
              <tr>
                <td colSpan={(isSuperAdmin || isAdmin) ? 5 : 4} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No users found matching your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
