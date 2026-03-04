import React from 'react';
import { useGetLeadsQuery } from '../components/features/api/leadsApi';
import { formatDistanceToNow } from 'date-fns';
import '../index.css';

const Leads = () => {
  const { data: leads, isLoading, error } = useGetLeadsQuery();

  if (isLoading) return <div className="main-content"><p style={{padding: '20px'}}>Loading leads...</p></div>;
  if (error) return <div className="main-content"><p style={{padding: '20px', color: 'red'}}>Error loading data.</p></div>;

  const getRelativeTime = (dateString) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch (e) {
      return 'Unknown date';
    }
  };

  return (
    <div className="main-content">
      <div className="page-title">
        <h1>Automation Leads</h1>
      </div>

      <div className="leads-container">
        {/* Table Header */}
        <div className="leads-header">
          <div className="lead-col col-username">Username</div>
          <div className="lead-col col-id">User ID</div>
          <div className="lead-col col-source">Source</div>
          <div className="lead-col col-date">Date Captured</div>
        </div>

        {/* Leads List */}
        <div className="leads-list">
          {leads && leads.length > 0 ? (
            leads.map((lead) => (
              <div key={lead.id} className="lead-row">
                
                {/* 1. Username Column */}
                <div className="lead-col col-username">
                  <div className="lead-green-icon">
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div className="lead-gray-box">
                    {lead.username ? lead.username.charAt(0).toUpperCase() : '@'}
                  </div>
                  <span className="lead-name">@{lead.username}</span>
                </div>

                {/* 2. User ID Column */}
                <div className="lead-col col-id text-muted">
                  {lead.instagramUserId}
                </div>

                {/* 3. Status/Source Column */}
                <div className="lead-col col-source">
                  <span className="lead-badge-live">{lead.source}</span>
                </div>

                {/* 4. Date Column */}
                <div className="lead-col col-date text-muted">
                  {getRelativeTime(lead.createdAt)}
                </div>

              </div>
            ))
          ) : (
            <div className="lead-row empty-row">
              <p>No leads found yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Leads;