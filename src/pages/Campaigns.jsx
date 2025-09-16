import React from 'react';
import NavBar from '../components/NavBar';
import { Card, Button, Input, Form, List } from 'antd';
import API from '../api/axios';
export default function Campaigns(){
  const [list, setList] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  React.useEffect(()=>{ API.get('/campaigns').then(r=>setList(r.data)).catch(()=>{}); },[]);
  const onFinish = async values => {
    setLoading(true);
    try{
      const res = await API.post('/campaigns', values);
      setList(prev=>[res.data, ...prev]);
    }catch(e){ }
    setLoading(false);
  };
  return (
    <div>
      <NavBar />
      <div className="p-6">
        <Card title="Create campaign">
          <Form layout="vertical" onFinish={onFinish} initialValues={{ audienceRule: {} }}>
            <Form.Item name="name" label="Campaign name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item name="audienceRule" label="Audience rule (JSON)">
              <Input.TextArea rows={3} placeholder='e.g. {"and":[{"spend":{">":100}}]}' />
            </Form.Item>
            <Form.Item name="message" label="Message">
              <Input.TextArea rows={3} />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading}>Create</Button>
            </Form.Item>
          </Form>
        </Card>
        <Card title="Campaigns" className="mt-4">
          <List dataSource={list} renderItem={item => (
            <List.Item>
              <div style={{ width: '100%' }}>
                <div className="font-bold">{item.name}</div>
                <div>{item.message}</div>
                <div className="mt-2">Suggestions:
                  <ul>
                    {item.suggestedMessages?.map((s,i)=>(<li key={i}>{s}</li>))}
                  </ul>
                </div>
              </div>
            </List.Item>
          )} />
        </Card>
      </div>
    </div>
  );
}
