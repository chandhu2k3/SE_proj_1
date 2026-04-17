'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL } from '@/lib/constants';

export default function ClassroomsPage() {
  const { token, role } = useAuth();
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    grade: '',
    section: '',
    capacity: 30
  });

  const isAdmin = role === 'ADMIN' || role === 'SUPER_ADMIN';

  const fetchData = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const userRes = await fetch(`${API_BASE_URL}/users/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!userRes.ok) throw new Error('Failed to fetch user profile');
      const userData = await userRes.json();
      setUser(userData);

      if (userData.schoolId) {
        const res = await fetch(`${API_BASE_URL}/schools/${userData.schoolId}/classrooms`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setClassrooms(Array.isArray(data) ? data : []);
        }
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingId 
        ? `${API_BASE_URL}/schools/${user.schoolId}/classrooms/${editingId}`
        : `${API_BASE_URL}/schools/${user.schoolId}/classrooms`;
      
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setShowForm(false);
        setEditingId(null);
        setFormData({ name: '', grade: '', section: '', capacity: 30 });
        fetchData();
      } else {
        const err = await res.json();
        alert(err.message || 'Failed to save classroom');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (cls: any) => {
    setEditingId(cls.id);
    setFormData({
      name: cls.name,
      grade: cls.grade,
      section: cls.section,
      capacity: cls.capacity
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this classroom?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/schools/${user.schoolId}/classrooms/${id}`, {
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

  if (loading) return <div style={{ padding: '2rem' }}>Loading classrooms...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1>Classroom Management</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage classrooms and learning environments</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => {
              if (showForm) {
                setEditingId(null);
                setFormData({ name: '', grade: '', section: '', capacity: 30 });
              }
              setShowForm(!showForm);
            }}
            className={showForm ? "btn btn-secondary" : "btn btn-primary"}
          >
            {showForm ? 'Cancel' : 'Add Classroom'}
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ 
          marginBottom: '2rem', 
          padding: '2rem', 
          backgroundColor: 'white', 
          borderRadius: '1rem', 
          border: '1px solid var(--card-border)',
          maxWidth: '500px'
        }}>
          <h3>{editingId ? 'Edit Classroom' : 'Create New Classroom'}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.5rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Name</label>
              <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required style={{ width: '100%', padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid #ccc', marginTop: '0.25rem' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Grade</label>
              <input type="text" value={formData.grade} onChange={e => setFormData({...formData, grade: e.target.value})} required style={{ width: '100%', padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid #ccc', marginTop: '0.25rem' }} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Section</label>
              <input type="text" value={formData.section} onChange={e => setFormData({...formData, section: e.target.value})} required style={{ width: '100%', padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid #ccc', marginTop: '0.25rem' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Capacity</label>
              <input type="number" value={formData.capacity} onChange={e => setFormData({...formData, capacity: parseInt(e.target.value)})} required style={{ width: '100%', padding: '0.6rem', borderRadius: '0.5rem', border: '1px solid #ccc', marginTop: '0.25rem' }} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            {editingId ? 'Update Classroom' : 'Save Classroom'}
          </button>
        </form>
      )}

      <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid var(--card-border)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--card-border)' }}>
              <th style={{ padding: '1rem', textAlign: 'left' }}>Class Name</th>
              <th style={{ padding: '1rem', textAlign: 'left' }}>Grade</th>
              <th style={{ padding: '1rem', textAlign: 'left' }}>Section</th>
              <th style={{ padding: '1rem', textAlign: 'left' }}>Capacity</th>
              {isAdmin && <th style={{ padding: '1rem', textAlign: 'left' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {classrooms.length > 0 ? classrooms.map(cls => (
              <tr key={cls.id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                <td style={{ padding: '1rem', fontWeight: '600' }}>{cls.name}</td>
                <td style={{ padding: '1rem' }}>{cls.grade}</td>
                <td style={{ padding: '1rem' }}>{cls.section}</td>
                <td style={{ padding: '1rem' }}>{cls.capacity} Students</td>
                {isAdmin && (
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => handleEdit(cls)} className="btn btn-secondary btn-sm">Edit</button>
                      <button onClick={() => handleDelete(cls.id)} className="btn btn-danger btn-sm">Delete</button>
                    </div>
                  </td>
                )}
              </tr>
            )) : (
              <tr>
                <td colSpan={isAdmin ? 5 : 4} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No classrooms found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
