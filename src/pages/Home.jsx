import React, { useState, useEffect } from 'react';
import { 
  Calendar, HelpCircle, TrendingUp, Eye, Users, MessageCircle, Check
} from 'lucide-react';
import '../index.css';

const Home = () => {
  const [dashboardData, setDashboardData] = useState({
    funnel: { messages: 0, seen: 0, pressed: 0 },
    analytics: { newFollowers: 0, totalMessages: 0 }
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch('http://localhost:5000/metrics');
        
        if (!response.ok) {
          throw new Error('Failed to fetch metrics data');
        }

        const data = await response.json();
        setDashboardData(data);
        setIsLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(err.message);
        setIsLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  return (
    <div className="home">
      {error && <div style={{color: 'red', marginBottom: '16px'}}>Error loading data: {error}</div>}
      <div className="dashboard-card checklist-card">
        <div className="checklist-item">
          <span>Get setup</span>
        </div>
        
        <div className="checklist-item active-step">
          <div className="step-content">
            <h3>Launch your first automation</h3>
            <p>Automate conversations and watch your DMs do the work for you</p>
          </div>
        </div>

        <div className="checklist-item">
          <div className="radio-circle checked"><Check size={14} strokeWidth={3} /></div>
          <span>Get a follow before DM</span>
        </div>
        <div className="checklist-item">
          <div className="radio-circle checked"><Check size={14} strokeWidth={3} /></div>
          <span>Answer all your FAQs</span>
        </div>
        <div className="checklist-item">
          <div className="radio-circle checked"><Check size={14} strokeWidth={3} /></div>
          <span>Collect data with forms</span>
        </div>
        <div className="checklist-item">
          <div className="radio-circle checked"><Check size={14} strokeWidth={3} /></div>
          <span>Refer & Earn</span>
        </div>
      </div>
      <div className="dashboard-card funnel-card">
        <div className="card-header">
          <div className="card-title">
            <Eye size={18} className="icon-purple" />
            <h2>Conversion Funnel</h2>
          </div>
          <button className="btn-date"><Calendar size={14} /> Last 7 days</button>
        </div>
        
        <div className="funnel-metrics">
          <div className="metric-col">
            <span className="metric-label">Messages</span>
            <span className="metric-value">
              {isLoading ? "..." : dashboardData.funnel.messages}
            </span>
          </div>
          <div className="metric-col border-left">
            <span className="metric-label">Seen</span>
            <span className="metric-value">
              {isLoading ? "..." : dashboardData.funnel.seen}
            </span>
          </div>
          <div className="metric-col border-left">
            <span className="metric-label">Pressed</span>
            <span className="metric-value">
              {isLoading ? "..." : dashboardData.funnel.pressed}
            </span>
          </div>
        </div>
        <div className="funnel-gradient-bar"></div>
      </div>

      <div className="dashboard-card analytics-card">
        <div className="card-header">
          <div className="card-title">
            <TrendingUp size={18} className="icon-purple" />
            <h2>Analytics</h2>
          </div>
          <button className="btn-date"><Calendar size={14} /> Last 7 days</button>
        </div>

        <div className="analytics-body">
          <div className="analytics-sidebar">
            <div className="analytics-metric active-metric">
              <div className="metric-header">
                <Users size={16} /> <span>New Followers</span>
              </div>
              <div className="metric-big">
                {isLoading ? "..." : dashboardData.analytics.newFollowers}
              </div>
              <div className="metric-sub">
                Followers gained through Zorcha <HelpCircle size={14} />
              </div>
            </div>
            <div className="analytics-metric">
              <div className="metric-header">
                <MessageCircle size={16} /> <span>Messages</span>
              </div>
              <div className="metric-big">
                {isLoading ? "..." : dashboardData.analytics.totalMessages}
              </div>
            </div>
          </div>
          <div className="analytics-chart-area">
            {isLoading ? <p>Loading data...</p> : <p>No follower data available</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
