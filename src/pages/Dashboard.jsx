import React from 'react';
import NavBar from '../components/NavBar';
import { Card } from 'antd';
export default function Dashboard(){
  return (
    <div>
      <NavBar />
      <div className="p-6">
        <div className="grid grid-cols-3 gap-4">
          <Card title="Total Customers">—</Card>
          <Card title="Active Campaigns">—</Card>
          <Card title="Revenue">—</Card>
        </div>
      </div>
    </div>
  );
}
