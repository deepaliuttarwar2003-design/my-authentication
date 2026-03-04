import React, { useState } from 'react';
import { useAddAutomationMutation } from '../components/features/api/automationApi';
import { FiSave, FiX } from 'react-icons/fi';
import '../index.css';

const AutomationForm = ({ onClose }) => {
  const [addAutomation, { isLoading }] = useAddAutomationMutation();
  
  const [formData, setFormData] = useState({
    keyword: '',
    replyMessage: '',
    isActive: true
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.keyword || !formData.replyMessage) return;

    try {
      await addAutomation(formData).unwrap();
      setFormData({ keyword: '', replyMessage: '', isActive: true });
      onClose(); 
    } catch (err) {
      console.error('Failed to save automation:', err);
      alert("Failed to save. Please try again.");
    }
  };

  return (
    <div className="glass-card" style={{ marginBottom: '25px', borderLeft: '4px solid #4f46e5' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h3>Create New Automation</h3>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>
          <FiX />
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Keyword Input */}
        <div className="form-group" style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Trigger Keyword</label>
          <input 
            type="text" 
            className="input-field" 
            placeholder="e.g. price, hello, discount"
            value={formData.keyword}
            onChange={(e) => setFormData({...formData, keyword: e.target.value})}
            required
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db' }}
          />
          <small style={{ color: '#6b7280' }}>When a user sends this word, the bot will reply.</small>
        </div>

        {/* Reply Message Input */}
        <div className="form-group" style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Reply Message</label>
          <textarea 
            className="input-field" 
            placeholder="What should the bot say?"
            value={formData.replyMessage}
            onChange={(e) => setFormData({...formData, replyMessage: e.target.value})}
            required
            rows="3"
            style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db' }}
          />
        </div>

        {/* Active Toggle */}
        <div className="form-group" style={{ marginBottom: '20px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={formData.isActive}
              onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
            />
            Activate immediately
          </label>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            type="submit" 
            className="btn-primary" 
            disabled={isLoading}
            style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            {isLoading ? 'Saving...' : <><FiSave /> Save Rule</>}
          </button>
          
          <button 
            type="button" 
            onClick={onClose}
            className="btn-secondary"
            style={{ padding: '10px 20px', background: '#f3f4f6', borderRadius: '6px', border: 'none', cursor: 'pointer' }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AutomationForm;