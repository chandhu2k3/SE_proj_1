'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';

const Navbar: React.FC = () => {
  const { isAuthenticated, logout, role } = useAuth();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  // Hide the navigation links if not authenticated
  // We also hide the entire navbar on the login page as requested (or implied)
  if (pathname === '/login' || pathname === '/') {
    return null;
  }

  return (
    <nav className="glass" style={{ 
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: '0.75rem 2rem', 
      backgroundColor: 'var(--card-bg)', 
      color: 'var(--foreground)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      borderBottom: '1px solid var(--card-border)',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)' 
    }}>
      <Link href="/" style={{ 
        color: 'var(--primary)', 
        fontWeight: '800', 
        textDecoration: 'none', 
        fontSize: '1.5rem', 
        letterSpacing: '-0.025em',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <div style={{ 
          width: '32px', 
          height: '32px', 
          backgroundColor: 'var(--primary)', 
          borderRadius: '0.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '0.875rem'
        }}>M</div>
        MSMP
      </Link>
      
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        {isAuthenticated && (
          <>
            <div style={{ display: 'flex', gap: '1.5rem', marginRight: '1rem' }}>
              <Link href="/dashboard" style={{ color: pathname === '/dashboard' ? 'var(--primary)' : 'var(--text-muted)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Dashboard</Link>
              
              {(role === 'SUPER_ADMIN') && (
                <Link href="/schools" style={{ color: pathname === '/schools' ? 'var(--primary)' : 'var(--text-muted)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Schools</Link>
              )}
              
              {(role !== 'STUDENT') && (
                <Link href="/users" style={{ color: pathname === '/users' ? 'var(--primary)' : 'var(--text-muted)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Users</Link>
              )}
              
              {(role !== 'SUPER_ADMIN') && (
                <Link href="/classrooms" style={{ color: pathname === '/classrooms' ? 'var(--primary)' : 'var(--text-muted)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Classrooms</Link>
              )}
              
              {(role !== 'SUPER_ADMIN') && (
                <Link href="/announcements" style={{ color: pathname === '/announcements' ? 'var(--primary)' : 'var(--text-muted)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Announcements</Link>
              )}

              <Link href="/profile" style={{ color: pathname === '/profile' ? 'var(--primary)' : 'var(--text-muted)', textDecoration: 'none', fontWeight: '500', transition: 'color 0.2s' }}>Profile</Link>
            </div>
            <button 
              onClick={logout}
              className="btn btn-danger btn-sm"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
