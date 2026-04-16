import React from 'react';
import Link from 'next/link';

export default function TeacherDashboard({ data }: { data: any }) {
  return (
    <div>
      <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <h3>Academic Quick Links</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <Link href="/classrooms" style={{ color: '#0070f3' }}>My Classrooms</Link>
          </li>
          <li>
            <Link href="/announcements" style={{ color: '#0070f3' }}>View Announcements</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
