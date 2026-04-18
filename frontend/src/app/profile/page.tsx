'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL } from '@/lib/constants';

export default function ProfilePage() {
  const { token } = useAuth();
  const [user, setUser] = useState<any>(null);
  const [school, setSchool] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) return;
      try {
        setLoading(true);
        // Fetch current user details
        const userRes = await fetch(`${API_BASE_URL}/users/me`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!userRes.ok) throw new Error('Failed to fetch profile');
        const userData = await userRes.json();
        setUser(userData);

        // Fetch school details if applicable
        if (userData.schoolId) {
          const schoolRes = await fetch(`${API_BASE_URL}/schools/${userData.schoolId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (schoolRes.ok) {
            const schoolData = await schoolRes.json();
            setSchool(schoolData);
          }
        }
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  if (loading) return <div style={{ padding: '2rem' }}>Loading profile...</div>;
  if (!user) return <div style={{ padding: '2rem' }}>User profile not found.</div>;

  return (
    <div style={{ 
      padding: '3rem 2rem', 
      maxWidth: '800px', 
      margin: '0 auto',
      animation: 'fadeIn 0.5s ease-out'
    }}>
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '1.5rem', 
        padding: '3rem', 
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
        border: '1px solid var(--card-border)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Header Background Accent */}
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          right: 0, 
          height: '120px', 
          background: 'linear-gradient(135deg, var(--primary) 0%, #4338ca 100%)',
          zIndex: 0
        }}></div>

        {/* Profile Header */}
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ 
            width: '100px', 
            height: '100px', 
            borderRadius: '50%', 
            backgroundColor: 'white', 
            margin: '0 auto 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            fontWeight: '700',
            color: 'var(--primary)',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            border: '4px solid white'
          }}>
            {user.firstName?.[0]}{user.lastName?.[0]}
          </div>
          <h1 style={{ marginBottom: '0.5rem', fontSize: '2rem' }}>{user.firstName} {user.lastName}</h1>
          <div style={{ 
            display: 'inline-block', 
            padding: '0.375rem 1rem', 
            borderRadius: '2rem', 
            backgroundColor: '#e0e7ff', 
            color: '#4338ca',
            fontSize: '0.875rem',
            fontWeight: '700',
            letterSpacing: '0.025em'
          }}>
            {user.role.replace('ROLE_', '')}
          </div>
        </div>

        {/* Profile Details */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '2rem',
          position: 'relative',
          zIndex: 1
        }}>
          <div className="profile-group">
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Email Address</label>
            <div style={{ fontSize: '1.125rem', fontWeight: '500' }}>{user.email}</div>
          </div>
          
          <div className="profile-group">
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Account Status</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: user.isActive ? 'var(--success)' : 'var(--error)', fontWeight: '600' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: user.isActive ? 'var(--success)' : 'var(--error)' }}></span>
              {user.isActive ? 'Active Member' : 'Deactivated'}
            </div>
          </div>

          <div className="profile-group" style={{ gridColumn: 'span 2' }}>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Associated Institution</label>
            <div style={{ 
              padding: '1.25rem', 
              backgroundColor: '#f8fafc', 
              borderRadius: '1rem', 
              border: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{ fontSize: '1.5rem' }}>🏫</div>
              <div>
                <div style={{ fontWeight: '700', color: 'var(--foreground)' }}>{school?.name || 'Platform Administrator'}</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{school?.address || 'Global Access'}</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '3rem', pt: '2rem', borderTop: '1px solid #f1f5f9', textAlign: 'center' }}>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Joined on {new Date().toLocaleDateString()} • MSMP secure account
          </p>
        </div>
      </div>
    </div>
  );
}
