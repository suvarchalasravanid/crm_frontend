// import React from 'react';
// import { Menu } from 'antd';
// import { Link, useLocation } from 'react-router-dom';
// export default function NavBar(){
//   const { pathname } = useLocation();
//   return (
//     <div className="shadow p-2 bg-white flex justify-between items-center">
//       <div className="text-xl font-bold">Xeno CRM</div>
//       <Menu mode="horizontal" selectedKeys={[pathname]}>
//         <Menu.Item key="/"><Link to="/">Dashboard</Link></Menu.Item>
//         <Menu.Item key="/customers"><Link to="/customers">Customers</Link></Menu.Item>
//         <Menu.Item key="/campaigns"><Link to="/campaigns">Campaigns</Link></Menu.Item>
//       </Menu>
//     </div>
//   );
// }


import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user'); // If you store user info as well
    navigate('/login');
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-100 shadow-md">
      <div className="text-xl font-bold">Xeno CRM</div>
      <div className="space-x-4">
        <Link to="/" className="hover:text-blue-600">Dashboard</Link>
        <Link to="/customers" className="hover:text-blue-600">Customers</Link>
        <Link to="/campaigns" className="hover:text-blue-600">Campaigns</Link>
        <button 
          onClick={handleLogout} 
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
