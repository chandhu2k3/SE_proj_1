'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL } from '@/lib/constants';
import Link from 'next/link';

export default function SchoolsPage() {
  const { token } = useAuth();
  const [schools, setSchools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      fetch(`${API_BASE_URL}/schools`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(res => {
          if (!res.ok) throw new Error(`Status ${res.status}: ${res.statusText}`);
          return res.json();
        })
        .then(data => {
          setSchools(data);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [token]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this school?')) return;
    
    try {
      const res = await fetch(`${API_BASE_URL}/schools/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: 'Failed to delete school' }));
        throw new Error(errorData.message || 'Failed to delete school');
      }
      
      setSchools(schools.filter(s => s.id !== id));
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h1>Schools Management</h1>
        <Link href="/schools/new">
          <button className="btn btn-primary">
            Add New School
          </button>
        </Link>
      </div>
      {error && <div style={{ color: 'red', marginBottom: '1rem', padding: '1rem', border: '1px solid red', borderRadius: '4px' }}>
        Failed to load schools: {error}
      </div>}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Name</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Code</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Email</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Status</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {schools.map(school => (
            <tr key={school.id}>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{school.name}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{school.code}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{school.contactEmail}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{school.isActive ? 'Active' : 'Inactive'}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Link href={`/schools/edit/${school.id}`}>
                    <button className="btn btn-secondary btn-sm">Edit</button>
                  </Link>
                  <button 
                    onClick={() => handleDelete(school.id)}
                    className="btn btn-danger btn-sm"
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
  );
}
