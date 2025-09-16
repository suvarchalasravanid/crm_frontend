import React from 'react';
import { Table, Card } from 'antd';
import API from '../api/axios';
import CustomerUpload from '../components/CustomerUpload';
import NavBar from '../components/NavBar';

export default function Customers() {
  const [customers, setCustomers] = React.useState([]);

  React.useEffect(() => {
    API.get('/customers')
      .then(res => setCustomers(res.data))
      .catch(err => console.error('Fetch customers failed:', err));
  }, []);

  const columns = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Phone', dataIndex: 'phone' },
    { title: 'Orders', dataIndex: 'orders', render: orders => orders.length }
  ];

  return (
    <div>
      <NavBar />
      <div style={{ padding: '20px' }}>
        <Card>
          <CustomerUpload setCustomers={setCustomers} />
        </Card>
        <Card style={{ marginTop: '20px' }}>
          <Table dataSource={customers} columns={columns} rowKey="_id" />
        </Card>
      </div>
    </div>
  );
}
