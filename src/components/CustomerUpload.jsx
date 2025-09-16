import React from 'react';
import { Upload, Button, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import API from '../api/axios';

export default function CustomerUpload({ setCustomers }) {
  const props = {
    accept: '.csv',
    beforeUpload: file => {
      console.log('beforeUpload', file.name);
      return true; // allow upload to proceed
    },
    customRequest: async ({ file, onSuccess, onError }) => {
      const form = new FormData();
      form.append('file', file);

      try {
        console.log('Uploading file...');
        const res = await API.post('/customers/upload', form, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
        console.log('Upload response:', res.data);
        message.success(`Imported ${res.data.imported} customers`);
        const updated = await API.get('/customers');
        setCustomers(updated.data);
        onSuccess("ok");
      } catch (err) {
        console.error('Upload error:', err);
        message.error('Upload failed');
        onError(err);
      }
    }
  };

  return (
    <Upload {...props} showUploadList={false}>
      <Button icon={<UploadOutlined />}>Upload CSV</Button>
    </Upload>
  );
}
