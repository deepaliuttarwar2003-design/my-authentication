import React, { useState } from 'react';
import { useGetAutomationsQuery } from '../components/features/api/automationApi';
import AutomationForm from '../components/AutomationForm';
import { FiPlus } from 'react-icons/fi';
import '../index.css';

const Automation = () => {
  const { data: automations, isLoading, error } = useGetAutomationsQuery();
  const [showForm, setShowForm] = useState(false);

  if (isLoading) return <div className="main-content">Loading...</div>;
  if (error) return <div className="main-content">Error loading data.</div>;

  return (
    <div className="main-content" style={{ maxWidth: '100%' }}>
      
      
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', marginTop:'30px' ,width: '100%' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#111827', margin: 4,}}>
          Automations
        </h1>
        
        {!showForm && (
          <button 
            className="btn-primary" 
            onClick={() => setShowForm(true)}
            style={{ width: 'auto', padding: '10px 20px', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <FiPlus /> New Model
          </button>
        )}
      </div>

      {showForm && (
        <div style={{ marginBottom: '25px', width: '100%' }}>
          <AutomationForm onClose={() => setShowForm(false)} />
        </div>
      )}

     
      <div className="dashboard-card" style={{ width: '100%', maxWidth: '100%', background: 'white', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
        <table className="styled-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '0.75rem', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Trigger Keyword</th>
              <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '0.75rem', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Reply Message</th>
              <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '0.75rem', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Status</th>
              <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '0.75rem', fontWeight: '600', color: '#6b7280', textTransform: 'uppercase' }}>Date Created</th>
            </tr>
          </thead>
          <tbody>
            {automations && automations.length > 0 ? (
              automations.map((auto) => (
                <tr key={auto.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  
                  <td style={{ padding: '16px 24px', fontWeight: '700', color: '#4f46e5', fontSize: '0.95rem' }}>
                    "{auto.keyword}"
                  </td>
                  <td style={{ padding: '16px 24px', color: '#374151' }}>{auto.replyMessage}</td>
                  <td style={{ padding: '16px 24px' }}>
              
                    <span style={{ 
                      background: auto.isActive ? '#dcfce7' : '#f3f4f6',
                      color: auto.isActive ? '#15803d' : '#4b5563',
                      padding: '4px 10px', 
                      borderRadius: '6px', 
                      fontSize: '0.85rem', 
                      fontWeight: '600' 
                    }}>
                      {auto.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td style={{ padding: '16px 24px', color: '#6b7280' }}>
                    {new Date(auto.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>No models found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Automation;