import React, { useState } from 'react';

const PeerComparison = ({ currentUser = { name: 'Rahul', city: 'Mumbai', earnings: 8500, claims: 3, protectedDays: 45 } }) => {
  const [leaderboard, setLeaderboard] = useState([
    { rank: 1, name: 'Amit K.', city: 'Mumbai', earnings: 12500, claims: 2, protectedDays: 60, badge: '🏆 Elite Protector' },
    { rank: 2, name: 'Priya S.', city: 'Delhi', earnings: 11200, claims: 1, protectedDays: 55, badge: '⭐ Top Earner' },
    { rank: 3, name: 'Rajesh M.', city: 'Bangalore', earnings: 10800, claims: 3, protectedDays: 50, badge: '⚡ Consistent' },
    { rank: 4, name: 'Sunita R.', city: 'Mumbai', earnings: 9500, claims: 2, protectedDays: 48, badge: '🛡️ Safe Rider' },
    { rank: 5, name: 'Vikram P.', city: 'Chennai', earnings: 8900, claims: 4, protectedDays: 42, badge: '🌟 Rising Star' },
  ]);

  const [badges, setBadges] = useState([
    { name: 'Safe Driver', icon: '🚗', earned: true, description: '30 days without incident' },
    { name: 'Weather Warrior', icon: '🌪️', earned: true, description: 'Survived 5+ weather events' },
    { name: 'Top Protector', icon: '🛡️', earned: false, description: 'Top 10% in protection score' },
    { name: 'Referral Hero', icon: '👥', earned: false, description: 'Referred 5+ friends' },
    { name: '100 Days Protected', icon: '💪', earned: true, description: 'Active coverage for 100 days' },
    { name: 'Early Bird', icon: '🌅', earned: true, description: 'Started coverage early' },
  ]);

  const calculateRank = () => {
    const userRank = leaderboard.findIndex(u => u.name === currentUser.name) + 1;
    if (userRank === 0) return 'Unranked';
    return `#${userRank}`;
  };

  const getPercentile = () => {
    return Math.floor(Math.random() * 30) + 70; // Mock percentile
  };

  return (
    <div style={{ padding: '20px', background: 'white', borderRadius: '12px', marginBottom: '20px' }}>
      <h3 style={{ marginBottom: '20px', color: '#1a237e' }}>🏆 Peer Comparison & Leaderboard</h3>

      {/* User Stats Card */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '20px',
        borderRadius: '12px',
        color: 'white',
        marginBottom: '20px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h4 style={{ fontSize: '20px', marginBottom: '5px' }}>👤 {currentUser.name}</h4>
            <p>{currentUser.city}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{calculateRank()}</div>
            <div style={{ fontSize: '12px' }}>Your Rank</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginTop: '20px', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>₹{currentUser.earnings}</div>
            <div style={{ fontSize: '12px' }}>Weekly Earnings</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{currentUser.claims}</div>
            <div style={{ fontSize: '12px' }}>Claims Filed</div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{currentUser.protectedDays}</div>
            <div style={{ fontSize: '12px' }}>Days Protected</div>
          </div>
        </div>
        <div style={{ marginTop: '15px', background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '8px' }}>
          <span>You're in the top {getPercentile()}% of workers in your city!</span>
        </div>
      </div>

      {/* Leaderboard */}
      <div style={{ marginBottom: '20px' }}>
        <h4 style={{ marginBottom: '15px' }}>🏅 Top Performers This Week</h4>
        <div style={{ background: '#f5f7fb', borderRadius: '12px', overflow: 'hidden' }}>
          {leaderboard.map(user => (
            <div key={user.rank} style={{
              display: 'flex',
              alignItems: 'center',
              padding: '12px 15px',
              borderBottom: '1px solid #e0e0e0',
              background: user.name === currentUser.name ? '#e3f2fd' : 'transparent'
            }}>
              <div style={{ width: '50px', fontWeight: 'bold', fontSize: '18px' }}>
                {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : user.rank === 3 ? '🥉' : `#${user.rank}`}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 'bold' }}>{user.name}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>{user.city}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 'bold' }}>₹{user.earnings}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>{user.badge}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Badges Collection */}
      <div>
        <h4 style={{ marginBottom: '15px' }}>🏅 Your Badges</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '10px' }}>
          {badges.map((badge, idx) => (
            <div key={idx} style={{
              padding: '10px',
              background: badge.earned ? '#e8f5e9' : '#f5f5f5',
              borderRadius: '10px',
              textAlign: 'center',
              opacity: badge.earned ? 1 : 0.5
            }}>
              <div style={{ fontSize: '24px' }}>{badge.icon}</div>
              <div style={{ fontSize: '14px', fontWeight: 'bold', marginTop: '5px' }}>{badge.name}</div>
              <div style={{ fontSize: '10px', color: '#666' }}>{badge.description}</div>
              {!badge.earned && <div style={{ fontSize: '10px', color: '#ff9800', marginTop: '5px' }}>🔒 Locked</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PeerComparison;