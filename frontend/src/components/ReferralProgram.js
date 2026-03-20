import React, { useState } from 'react';

const ReferralProgram = ({ currentUser = { name: 'Rahul', referralCode: 'GIG2026', referralsCount: 3 } }) => {
  const [referrals, setReferrals] = useState([
    { id: 1, name: 'Amit Sharma', status: 'active', reward: '₹200', date: '2026-03-15' },
    { id: 2, name: 'Priya Patel', status: 'active', reward: '₹200', date: '2026-03-10' },
    { id: 3, name: 'Rajesh Kumar', status: 'pending', reward: '₹200', date: '2026-03-05' }
  ]);
  
  const [copied, setCopied] = useState(false);
  
  const referralLink = `https://gigguardian.ai/ref/${currentUser.referralCode}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const calculateRewards = () => {
    const activeReferrals = referrals.filter(r => r.status === 'active').length;
    return activeReferrals * 200;
  };

  const calculateFreeWeeks = () => {
    const activeReferrals = referrals.filter(r => r.status === 'active').length;
    return Math.floor(activeReferrals / 2);
  };

  return (
    <div style={{ padding: '20px', background: 'white', borderRadius: '12px', marginBottom: '20px' }}>
      <h3 style={{ marginBottom: '20px', color: '#1a237e' }}>👥 Referral Program</h3>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '20px' }}>
        <div style={{ textAlign: 'center', padding: '15px', background: '#e8f5e9', borderRadius: '10px' }}>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#4caf50' }}>{currentUser.referralsCount}</div>
          <div style={{ fontSize: '12px' }}>Total Referrals</div>
        </div>
        <div style={{ textAlign: 'center', padding: '15px', background: '#fff3e0', borderRadius: '10px' }}>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#ff9800' }}>₹{calculateRewards()}</div>
          <div style={{ fontSize: '12px' }}>Rewards Earned</div>
        </div>
        <div style={{ textAlign: 'center', padding: '15px', background: '#e3f2fd', borderRadius: '10px' }}>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#2196f3' }}>{calculateFreeWeeks()}</div>
          <div style={{ fontSize: '12px' }}>Free Weeks</div>
        </div>
      </div>

      {/* Referral Link */}
      <div style={{
        background: '#f5f7fb',
        padding: '15px',
        borderRadius: '10px',
        marginBottom: '20px'
      }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Your Referral Link</label>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={referralLink}
            readOnly
            style={{
              flex: 1,
              padding: '10px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '12px',
              background: 'white'
            }}
          />
          <button
            onClick={copyToClipboard}
            style={{
              padding: '10px 20px',
              background: '#1a237e',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            {copied ? '✓ Copied!' : 'Copy'}
          </button>
        </div>
        <div style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
          Your referral code: <strong>{currentUser.referralCode}</strong>
        </div>
      </div>

      {/* Referral Benefits */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '15px',
        borderRadius: '10px',
        color: 'white',
        marginBottom: '20px'
      }}>
        <h4 style={{ marginBottom: '10px' }}>🎁 Referral Benefits</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', fontSize: '13px' }}>
          <div>✓ ₹200 per successful referral</div>
          <div>✓ 1 free week for every 2 referrals</div>
          <div>✓ 10% off your premium for 5+ referrals</div>
          <div>✓ Exclusive "Referral Hero" badge</div>
        </div>
      </div>

      {/* Referral History */}
      <div>
        <h4 style={{ marginBottom: '15px' }}>📋 Referral History</h4>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f5f7fb' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Name</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Date</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Reward</th>
              </tr>
            </thead>
            <tbody>
              {referrals.map(ref => (
                <tr key={ref.id} style={{ borderBottom: '1px solid #e0e0e0' }}>
                  <td style={{ padding: '10px' }}>{ref.name}</td>
                  <td style={{ padding: '10px' }}>{ref.date}</td>
                  <td style={{ padding: '10px' }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      background: ref.status === 'active' ? '#e8f5e9' : '#fff3e0',
                      color: ref.status === 'active' ? '#4caf50' : '#ff9800'
                    }}>
                      {ref.status === 'active' ? 'Active' : 'Pending'}
                    </span>
                  </td>
                  <td style={{ padding: '10px' }}>{ref.status === 'active' ? ref.reward : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Share Options */}
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>Share your referral link</p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button style={{ padding: '8px 16px', background: '#25D366', color: 'white', border: 'none', borderRadius: '20px', cursor: 'pointer' }}>📱 WhatsApp</button>
          <button style={{ padding: '8px 16px', background: '#1DA1F2', color: 'white', border: 'none', borderRadius: '20px', cursor: 'pointer' }}>🐦 Twitter</button>
          <button style={{ padding: '8px 16px', background: '#4267B2', color: 'white', border: 'none', borderRadius: '20px', cursor: 'pointer' }}>📘 Facebook</button>
        </div>
      </div>
    </div>
  );
};

export default ReferralProgram;