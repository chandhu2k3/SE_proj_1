import React from 'react';
import Link from 'next/link';

export default function AdminDashboard({ data }: { data: any }) {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
          <h3>Users in School</h3>
          <p style={{ fontSize: '2rem' }}>{data?.stats?.totalUsersInSchool || 0}</p>
        </div>
      </div>
      <div>
        <h3>School Management</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          <Link href="/classrooms">
            <button className="btn btn-primary">Manage Classrooms</button>
          </Link>
          <Link href="/announcements">
            <button className="btn btn-secondary">Post Announcement</button>
          </Link>
          <Link href="/users">
            <button className="btn btn-outline">Manage Staff & Students</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
