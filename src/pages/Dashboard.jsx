import React from 'react';
import { useGetUsersQuery, useDeleteUserMutation } from '../components/features/api/userApi';
import { useNavigate } from 'react-router-dom';
import { FiEdit, FiTrash2 } from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import '../index.css';


const chartData = [
  { day: 'Mon', activeUsers: 12 },
  { day: 'Tue', activeUsers: 45 },
  { day: 'Wed', activeUsers: 30 },
  { day: 'Thu', activeUsers: 80 },
  { day: 'Fri', activeUsers: 65 },
  { day: 'Sat', activeUsers: 110 },
  { day: 'Sun', activeUsers: 95 },
];

const Dashboard = () => {
  const { data: users, isLoading, error } = useGetUsersQuery();
  const [deleteUser] = useDeleteUserMutation();
  const navigate = useNavigate();

  if (isLoading) return <div style={{textAlign: 'center', marginTop: '50px'}}>Loading...</div>;
  if (error) return <div style={{textAlign: 'center', marginTop: '50px', color: 'red'}}>Error loading data</div>;

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      await deleteUser(id);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
      </div>
      
      {/* 3. The New Chart Section */}
      <div style={{ 
        backgroundColor: 'white', 
        padding: '25px', 
        borderRadius: '12px', 
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)', 
        marginBottom: '30px', /* Adds space between chart and table */
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <h3 style={{ marginTop: 0, marginBottom: '20px', color: '#333', fontSize: '1.2rem' }}>
          Weekly Active Users
        </h3>
        
        {/* ResponsiveContainer makes it shrink/grow perfectly on mobile & desktop */}
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 14}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 14}} />
              <Tooltip 
                contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}
              />
              <Line 
                type="monotone" 
                dataKey="activeUsers" 
                stroke="#611dd7" /* Matches your Flowtica purple theme! */
                strokeWidth={4} 
                dot={{ r: 4, strokeWidth: 2, fill: 'white' }} 
                activeDot={{ r: 8, strokeWidth: 0, fill: '#611dd7' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* --- END OF CHART SECTION --- */}

      <div className="table-wrapper">
        <table className="styled-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Plan</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users && users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td style={{ fontWeight: 'bold' }}>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span style={{
                      padding: '4px 10px',
                      borderRadius: '20px',
                      backgroundColor: user.plan === 'premium' ? '#dbeafe' : '#f3f4f6',
                      color: user.plan === 'premium' ? '#1e40af' : '#374151',
                      fontSize: '0.85rem',
                      fontWeight: 'bold'
                    }}>
                      {user.plan || 'Free'}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="action-btn edit" 
                      onClick={() => navigate(`/edit-user/${user.id}`)}
                    >
                      <FiEdit />
                    </button>
                    <button 
                      className="action-btn delete" 
                      onClick={() => handleDelete(user.id)}
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '30px' }}>
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;