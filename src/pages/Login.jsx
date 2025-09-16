import React from 'react';
import { Card } from 'antd';
import API from '../api/axios';
function Login(){
  React.useEffect(()=>{
    if (window.google) {
      google.accounts.id.initialize({
        client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
        callback: async (response) => {
          const { credential } = response;
          try {
            const res = await API.post('/auth/google', { idToken: credential });
            localStorage.setItem('token', res.data.token);
            window.location.href = '/';
          } catch (err) { console.error(err); }
        }
      });
      google.accounts.id.renderButton(document.getElementById('gbtn'), { theme: 'outline', size: 'large' });
    }
  },[]);
  return (
    <div className="h-screen flex items-center justify-center bg-slate-50">
      <Card style={{ width: 420 }}>
        <h2 className="text-2xl mb-4">Sign in to CRM Xeno</h2>
        <div id="gbtn"></div>
      </Card>
    </div>
  );
}
export default Login;
