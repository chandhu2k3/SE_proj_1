'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL } from '@/lib/constants';

export default function NewSchoolPage() {
  const { token } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    address: '',
    contactEmail: '',
    contactPhone: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/schools`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        router.push('/schools');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <button 
        onClick={() => router.push('/schools')} 
        className="btn btn-secondary btn-sm"
        style={{ marginBottom: '1rem' }}
      >
        &larr; Back to Schools
      </button>
      <h1>Register New School</h1>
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
            onChange={(e) => setFormData({...formData, code: e.target.value})} 
            required 
            style={{ width: '100%', padding: '0.5rem' }}
          />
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
          <label>Address:</label><br />
          <textarea 
            value={formData.address} 
            onChange={(e) => setFormData({...formData, address: e.target.value})} 
            style={{ width: '100%', padding: '0.5rem', minHeight: '100px' }}
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
          Create School
        </button>
      </form>
    </div>
  );
}
