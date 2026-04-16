import React from 'react';
import Link from 'next/link';

export default function StudentDashboard({ data }: { data: any }) {
  return (
    <div>
      <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <h3>My Portal</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <Link href="/profile" style={{ color: '#0070f3' }}>My Profile</Link>
          </li>
          <li>
            <Link href="/announcements" style={{ color: '#0070f3' }}>School Announcements</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
