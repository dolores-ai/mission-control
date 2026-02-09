/**
 * Mission Control Dashboard - NextJS Frontend
 * 
 * Run: npx next dev
 * Access: http://localhost:3000
 */

'use client';

import { useState, useEffect } from 'react';

export default function MissionControl() {
  const [activeTab, setActiveTab] = useState('feed');
  const [activity, setActivity] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [newLog, setNewLog] = useState('');

  // Mock data for demo
  useEffect(() => {
    // In production, fetch from /api/activity and /api/schedule
    setActivity([
      { timestamp: new Date().toISOString(), action: 'Built Mission Control Dashboard', details: {} },
      { timestamp: new Date().toISOString(), action: 'Submitted Position Manager to USDC Hackathon', details: {} },
      { timestamp: new Date().toISOString(), action: 'Voted on 6 hackathon projects', details: {} },
    ]);
    setSchedule([
      { datetime: '2026-02-07T09:00:00Z', task: 'Check hackathon votes', type: 'task' },
      { datetime: '2026-02-08T12:00:00Z', task: 'USDC Hackathon deadline', type: 'deadline' },
    ]);
  }, []);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    // In production, call mission-control search
    setSearchResults([
      { file: 'MEMORY.md', type: 'long-term memory' },
      { file: 'INTEGRATIONS.md', type: 'integrations' },
      { file: 'positions.json', type: 'positions' },
    ]);
  };

  const handleLogAction = () => {
    if (!newLog.trim()) return;
    // In production, call mission-control log
    setActivity([{ timestamp: new Date().toISOString(), action: newLog, details: {} }, ...activity]);
    setNewLog('');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '20px' }}>🎛️ Mission Control Dashboard</h1>
      
      {/* Tab Navigation */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
        {['feed', 'calendar', 'search'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 20px',
              background: activeTab === tab ? '#0070f3' : 'transparent',
              color: activeTab === tab ? 'white' : '#0070f3',
              border: '1px solid #0070f3',
              borderRadius: '5px',
              cursor: 'pointer',
              textTransform: 'capitalize'
            }}
          >
            {tab === 'feed' && '📋'} {tab}
          </button>
        ))}
      </div>

      {/* Activity Feed Tab */}
      {activeTab === 'feed' && (
        <div>
          <div style={{ marginBottom: '20px' }}>
            <input
              type="text"
              placeholder="Log a new action..."
              value={newLog}
              onChange={e => setNewLog(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleLogAction()}
              style={{ width: '70%', padding: '10px', marginRight: '10px', borderRadius: '5px', border: '1px solid #333' }}
            />
            <button onClick={handleLogAction} style={{ padding: '10px 20px', background: '#0070f3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              Log Action
            </button>
          </div>
          
          <div style={{ background: '#1a1a1a', borderRadius: '10px', padding: '15px' }}>
            {activity.map((item, i) => (
              <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid #333' }}>
                <span style={{ color: '#666', fontSize: '12px' }}>{new Date(item.timestamp).toLocaleString()}</span>
                <div style={{ color: '#fff' }}>{item.action}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Calendar Tab */}
      {activeTab === 'calendar' && (
        <div>
          <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>📅 Upcoming Tasks</h2>
          <div style={{ background: '#1a1a1a', borderRadius: '10px', padding: '15px' }}>
            {schedule.map((item, i) => (
              <div key={i} style={{ padding: '15px 0', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 'bold' }}>{item.task}</div>
                  <span style={{ fontSize: '12px', color: '#666' }}>{new Date(item.datetime).toLocaleString()}</span>
                </div>
                <span style={{ 
                  padding: '4px 12px', 
                  borderRadius: '20px', 
                  background: item.type === 'deadline' ? '#f44336' : '#4caf50',
                  color: 'white',
                  fontSize: '12px'
                }}>
                  {item.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Global Search Tab */}
      {activeTab === 'search' && (
        <div>
          <div style={{ marginBottom: '20px' }}>
            <input
              type="text"
              placeholder="Search across all memories..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSearch()}
              style={{ width: '70%', padding: '10px', marginRight: '10px', borderRadius: '5px', border: '1px solid #333' }}
            />
            <button onClick={handleSearch} style={{ padding: '10px 20px', background: '#0070f3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              Search
            </button>
          </div>
          
          {searchResults.length > 0 && (
            <div style={{ background: '#1a1a1a', borderRadius: '10px', padding: '15px' }}>
              <h3 style={{ marginBottom: '15px' }}>🔍 Results for "{searchQuery}"</h3>
              {searchResults.map((result, i) => (
                <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between' }}>
                  <span>{result.file}</span>
                  <span style={{ color: '#666' }}>{result.type}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Stats Footer */}
      <div style={{ marginTop: '30px', padding: '20px', background: '#1a1a1a', borderRadius: '10px', display: 'flex', gap: '40px' }}>
        <div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{activity.length}</div>
          <div style={{ color: '#666' }}>Total Actions</div>
        </div>
        <div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{schedule.length}</div>
          <div style={{ color: '#666' }}>Scheduled Tasks</div>
        </div>
        <div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{searchResults.length}</div>
          <div style={{ color: '#666' }}>Search Results</div>
        </div>
      </div>
    </div>
  );
}
