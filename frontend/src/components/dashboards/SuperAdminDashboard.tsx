import React from 'react';
import Link from 'next/link';

export default function SuperAdminDashboard({ data }: { data: any }) {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
          <h3>Total Schools</h3>
          <p style={{ fontSize: '2rem' }}>{data?.stats?.totalSchools || 0}</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
          <h3>Total Users</h3>
          <p style={{ fontSize: '2rem' }}>{data?.stats?.totalUsers || 0}</p>
        </div>
      </div>
      <div>
        <h3>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <Link href="/schools">
            <button className="btn btn-primary">Manage Schools</button>
          </Link>
          <Link href="/users">
            <button className="btn btn-secondary">Manage Users</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
