'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL } from '@/lib/constants';

export default function EditSchoolPage() {
  const { token } = useAuth();
  const router = useRouter();
  const params = useParams();
  const schoolId = params.id;

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    address: '',
    contactEmail: '',
    contactPhone: '',
    isActive: true
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSchool = async () => {
      if (!token || !schoolId) return;
      try {
        const response = await fetch(`${API_BASE_URL}/schools/${schoolId}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) throw new Error('Failed to fetch school details');
        const data = await response.json();
        setFormData({
          name: data.name || '',
          code: data.code || '',
          address: data.address || '',
          contactEmail: data.contactEmail || '',
          contactPhone: data.contactPhone || '',
          isActive: data.isActive
        });
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSchool();
  }, [token, schoolId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/schools/${schoolId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        router.push('/schools');
      } else {
        throw new Error('Failed to update school');
      }
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>Error: {error}</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <button 
        onClick={() => router.push('/schools')} 
        className="btn btn-secondary btn-sm"
        style={{ marginBottom: '1rem' }}
      >
        &larr; Back to Schools
      </button>
      <h1>Edit School</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label>School Name:</label><br />
          <input 
            type="text" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
            required 
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>School Code:</label><br />
          <input 
            type="text" 
            value={formData.code} 
            readOnly
            disabled
            style={{ width: '100%', padding: '0.5rem', backgroundColor: '#f0f0f0' }}
          />
          <small>Code cannot be changed</small>
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Contact Email:</label><br />
          <input 
            type="email" 
            value={formData.contactEmail} 
            onChange={(e) => setFormData({...formData, contactEmail: e.target.value})} 
            required 
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Contact Phone:</label><br />
          <input 
            type="text" 
            value={formData.contactPhone} 
            onChange={(e) => setFormData({...formData, contactPhone: e.target.value})} 
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Address:</label><br />
          <textarea 
            value={formData.address} 
            onChange={(e) => setFormData({...formData, address: e.target.value})} 
            style={{ width: '100%', padding: '0.5rem', minHeight: '100px' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>
            <input 
              type="checkbox" 
              checked={formData.isActive} 
              onChange={(e) => setFormData({...formData, isActive: e.target.checked})} 
            />
            {' '}Active
          </label>
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
          Update School
        </button>
      </form>
    </div>
  );
}
