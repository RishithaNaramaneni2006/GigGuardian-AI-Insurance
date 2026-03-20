import React, { useState } from 'react';

const WorkerOnboarding = ({ setWorkerData }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    platform: '',
    city: '',
    area: '',
    vehicleType: '',
    weeklyEarnings: '',
    workingDays: '',
    averageOrders: '',
    aadharNumber: '',
    bankAccount: '',
    ifscCode: ''
  });
  const [errors, setErrors] = useState({});

  const platforms = [
    { name: 'Zomato', icon: '🍔', color: '#ff4757' },
    { name: 'Swiggy', icon: '🍕', color: '#ff6b81' },
    { name: 'Zepto', icon: '⚡', color: '#ffa502' },
    { name: 'Amazon', icon: '📦', color: '#ffa502' },
    { name: 'Dunzo', icon: '🐕', color: '#4cd964' },
    { name: 'Blinkit', icon: '⚡', color: '#007aff' }
  ];

  const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 
    'Hyderabad', 'Pune', 'Ahmedabad', 'Vijayawada', 'Guntur',
    'Visakhapatnam', 'Tirupati', 'Warangal', 'Coimbatore'
  ];

  const vehicleTypes = [
    { name: 'Bicycle', icon: '🚲', desc: 'Eco-friendly' },
    { name: 'Scooter', icon: '🛵', desc: 'Most popular' },
    { name: 'Motorcycle', icon: '🏍️', desc: 'Fast delivery' },
    { name: 'Walking', icon: '🚶', desc: 'Hyperlocal' }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.fullName) newErrors.fullName = 'Full name is required';
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      else if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Enter 10-digit number';
      if (!formData.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter valid email';
      if (!formData.aadharNumber) newErrors.aadharNumber = 'Aadhar number is required';
      else if (!/^\d{12}$/.test(formData.aadharNumber)) newErrors.aadharNumber = 'Enter 12-digit Aadhar';
    }
    if (step === 2) {
      if (!formData.platform) newErrors.platform = 'Select your platform';
      if (!formData.city) newErrors.city = 'Select your city';
      if (!formData.area) newErrors.area = 'Enter your working area';
    }
    if (step === 3) {
      if (!formData.weeklyEarnings) newErrors.weeklyEarnings = 'Enter weekly earnings';
      if (!formData.bankAccount) newErrors.bankAccount = 'Account number required';
      if (!formData.ifscCode) newErrors.ifscCode = 'IFSC code required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => { if (validateStep()) { setStep(step + 1); window.scrollTo(0, 0); } };
  const prevStep = () => { setStep(step - 1); window.scrollTo(0, 0); };
  const handleSubmit = (e) => { e.preventDefault(); if (validateStep()) { setWorkerData(formData); setStep(4); } };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      {/* Progress Bar */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          {['Personal', 'Work', 'Banking', 'Complete'].map((label, idx) => (
            <div key={idx} style={{ textAlign: 'center', flex: 1 }}>
              <div style={{
                width: '40px',
                height: '40px',
                margin: '0 auto',
                borderRadius: '50%',
                background: step > idx ? '#4caf50' : step === idx + 1 ? '#667eea' : '#e0e0e0',
                color: step > idx || step === idx + 1 ? 'white' : '#999',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                transition: 'all 0.3s'
              }}>
                {step > idx ? '✓' : idx + 1}
              </div>
              <div style={{ fontSize: '12px', marginTop: '8px', color: step === idx + 1 ? '#667eea' : '#999' }}>
                {label}
              </div>
            </div>
          ))}
        </div>
        <div style={{ height: '4px', background: '#e0e0e0', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ width: `${(step - 1) * 33.33}%`, height: '100%', background: 'linear-gradient(90deg, #667eea, #764ba2)', transition: 'width 0.3s' }} />
        </div>
      </div>

      {/* Step 1 - Personal Info */}
      {step === 1 && (
        <div>
          <h2 style={{ fontSize: '28px', color: '#1a237e', marginBottom: '8px' }}>👤 Personal Information</h2>
          <p style={{ color: '#666', marginBottom: '30px' }}>Tell us about yourself to get started</p>
          
          <div style={{ display: 'grid', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                style={{ width: '100%', padding: '14px', border: `2px solid ${errors.fullName ? '#f44336' : '#e0e0e0'}`, borderRadius: '12px', fontSize: '14px' }}
              />
              {errors.fullName && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.fullName}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  style={{ width: '100%', padding: '14px', border: `2px solid ${errors.phone ? '#f44336' : '#e0e0e0'}`, borderRadius: '12px', fontSize: '14px' }}
                />
                {errors.phone && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.phone}</span>}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  style={{ width: '100%', padding: '14px', border: `2px solid ${errors.email ? '#f44336' : '#e0e0e0'}`, borderRadius: '12px', fontSize: '14px' }}
                />
                {errors.email && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.email}</span>}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>Aadhar Number *</label>
              <input
                type="text"
                name="aadharNumber"
                value={formData.aadharNumber}
                onChange={handleChange}
                placeholder="123456789012"
                maxLength="12"
                style={{ width: '100%', padding: '14px', border: `2px solid ${errors.aadharNumber ? '#f44336' : '#e0e0e0'}`, borderRadius: '12px', fontSize: '14px' }}
              />
              {errors.aadharNumber && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.aadharNumber}</span>}
              <span style={{ fontSize: '11px', color: '#999', marginTop: '5px', display: 'block' }}>🔒 Your Aadhar is encrypted and secure</span>
            </div>
          </div>
        </div>
      )}

      {/* Step 2 - Work Details */}
      {step === 2 && (
        <div>
          <h2 style={{ fontSize: '28px', color: '#1a237e', marginBottom: '8px' }}>🏢 Work Details</h2>
          <p style={{ color: '#666', marginBottom: '30px' }}>Tell us about your delivery work</p>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '500', color: '#333' }}>Delivery Platform *</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              {platforms.map(platform => (
                <button
                  key={platform.name}
                  type="button"
                  onClick={() => setFormData({ ...formData, platform: platform.name.toLowerCase() })}
                  style={{
                    padding: '15px',
                    background: formData.platform === platform.name.toLowerCase() ? `linear-gradient(135deg, ${platform.color}20, ${platform.color}40)` : '#f8f9fa',
                    border: formData.platform === platform.name.toLowerCase() ? `2px solid ${platform.color}` : '2px solid #e0e0e0',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.3s'
                  }}
                >
                  <div style={{ fontSize: '32px', marginBottom: '8px' }}>{platform.icon}</div>
                  <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{platform.name}</div>
                </button>
              ))}
            </div>
            {errors.platform && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '8px', display: 'block' }}>{errors.platform}</span>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>City *</label>
              <select name="city" value={formData.city} onChange={handleChange} style={{ width: '100%', padding: '14px', border: `2px solid ${errors.city ? '#f44336' : '#e0e0e0'}`, borderRadius: '12px', fontSize: '14px', background: 'white' }}>
                <option value="">Select your city</option>
                {cities.map(city => <option key={city} value={city}>{city}</option>)}
              </select>
              {errors.city && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.city}</span>}
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>Working Area *</label>
              <input type="text" name="area" value={formData.area} onChange={handleChange} placeholder="e.g., Andheri East" style={{ width: '100%', padding: '14px', border: `2px solid ${errors.area ? '#f44336' : '#e0e0e0'}`, borderRadius: '12px', fontSize: '14px' }} />
              {errors.area && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.area}</span>}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '12px', fontWeight: '500', color: '#333' }}>Vehicle Type</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
              {vehicleTypes.map(vehicle => (
                <button
                  key={vehicle.name}
                  type="button"
                  onClick={() => setFormData({ ...formData, vehicleType: vehicle.name.toLowerCase() })}
                  style={{
                    padding: '12px',
                    background: formData.vehicleType === vehicle.name.toLowerCase() ? '#e8eaf6' : '#f8f9fa',
                    border: formData.vehicleType === vehicle.name.toLowerCase() ? '2px solid #667eea' : '2px solid #e0e0e0',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '28px' }}>{vehicle.icon}</div>
                  <div style={{ fontSize: '13px', fontWeight: '500', marginTop: '5px' }}>{vehicle.name}</div>
                  <div style={{ fontSize: '10px', color: '#999' }}>{vehicle.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 3 - Banking & Earnings */}
      {step === 3 && (
        <div>
          <h2 style={{ fontSize: '28px', color: '#1a237e', marginBottom: '8px' }}>💰 Banking & Earnings</h2>
          <p style={{ color: '#666', marginBottom: '30px' }}>Where to send your payouts</p>

          <div style={{ display: 'grid', gap: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>Weekly Earnings (₹) *</label>
                <input type="number" name="weeklyEarnings" value={formData.weeklyEarnings} onChange={handleChange} placeholder="e.g., 8000" style={{ width: '100%', padding: '14px', border: `2px solid ${errors.weeklyEarnings ? '#f44336' : '#e0e0e0'}`, borderRadius: '12px', fontSize: '14px' }} />
                {errors.weeklyEarnings && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.weeklyEarnings}</span>}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>Working Days/Week</label>
                <input type="number" name="workingDays" value={formData.workingDays} onChange={handleChange} placeholder="e.g., 6" min="1" max="7" style={{ width: '100%', padding: '14px', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '14px' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>Average Orders/Day</label>
              <input type="number" name="averageOrders" value={formData.averageOrders} onChange={handleChange} placeholder="e.g., 25" style={{ width: '100%', padding: '14px', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '14px' }} />
            </div>

            <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '2px dashed #e0e0e0' }}>
              <h3 style={{ fontSize: '18px', color: '#1a237e', marginBottom: '20px' }}>🏦 Bank Account Details</h3>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>Account Number *</label>
                <input type="text" name="bankAccount" value={formData.bankAccount} onChange={handleChange} placeholder="Enter bank account number" style={{ width: '100%', padding: '14px', border: `2px solid ${errors.bankAccount ? '#f44336' : '#e0e0e0'}`, borderRadius: '12px', fontSize: '14px' }} />
                {errors.bankAccount && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.bankAccount}</span>}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#333' }}>IFSC Code *</label>
                <input type="text" name="ifscCode" value={formData.ifscCode} onChange={handleChange} placeholder="e.g., SBIN0001234" style={{ width: '100%', padding: '14px', border: `2px solid ${errors.ifscCode ? '#f44336' : '#e0e0e0'}`, borderRadius: '12px', fontSize: '14px' }} />
                {errors.ifscCode && <span style={{ color: '#f44336', fontSize: '12px', marginTop: '5px', display: 'block' }}>{errors.ifscCode}</span>}
                <span style={{ fontSize: '11px', color: '#999', marginTop: '5px', display: 'block' }}>Find IFSC on your cheque book or passbook</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 4 - Success */}
      {step === 4 && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '80px', height: '80px', margin: '0 auto 20px', background: 'linear-gradient(135deg, #4caf50, #45a049)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', color: 'white', animation: 'bounceIn 0.5s' }}>✓</div>
          <h2 style={{ fontSize: '28px', color: '#1a237e', marginBottom: '10px' }}>Welcome to GigGuardian! 🎉</h2>
          <p style={{ color: '#666', marginBottom: '30px' }}>Your account has been successfully created.</p>

          <div style={{ background: '#f8f9fa', borderRadius: '16px', padding: '20px', marginBottom: '25px', textAlign: 'left' }}>
            <h3 style={{ marginBottom: '15px', color: '#1a237e' }}>📋 Registration Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
              <div><span style={{ color: '#666' }}>Name:</span> <strong>{formData.fullName}</strong></div>
              <div><span style={{ color: '#666' }}>Phone:</span> <strong>{formData.phone}</strong></div>
              <div><span style={{ color: '#666' }}>Platform:</span> <strong>{formData.platform}</strong></div>
              <div><span style={{ color: '#666' }}>Location:</span> <strong>{formData.city}, {formData.area}</strong></div>
              <div><span style={{ color: '#666' }}>Weekly Premium:</span> <strong style={{ color: '#667eea' }}>₹{Math.round(formData.weeklyEarnings * 0.06)}</strong></div>
              <div><span style={{ color: '#666' }}>Coverage:</span> <strong style={{ color: '#667eea' }}>Up to ₹{Math.round(formData.weeklyEarnings * 0.8)}/week</strong></div>
            </div>
          </div>

          <div style={{ background: '#e3f2fd', borderRadius: '12px', padding: '15px', textAlign: 'left' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>✨ What's next?</p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ padding: '5px 0', paddingLeft: '25px', position: 'relative' }}><span style={{ position: 'absolute', left: 0, color: '#4caf50' }}>✓</span> Your policy is being activated</li>
              <li style={{ padding: '5px 0', paddingLeft: '25px', position: 'relative' }}><span style={{ position: 'absolute', left: 0, color: '#4caf50' }}>✓</span> You'll receive a confirmation SMS</li>
              <li style={{ padding: '5px 0', paddingLeft: '25px', position: 'relative' }}><span style={{ position: 'absolute', left: 0, color: '#4caf50' }}>✓</span> Check Risk Assessment for your personalized plan</li>
            </ul>
          </div>
        </div>
      )}

      {/* Buttons */}
      {step !== 4 && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
          {step > 1 && <button onClick={prevStep} style={{ padding: '12px 30px', background: '#f0f0f0', border: 'none', borderRadius: '30px', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }}>← Back</button>}
          {step < 3 ? <button onClick={nextStep} style={{ padding: '12px 30px', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', border: 'none', borderRadius: '30px', cursor: 'pointer', fontSize: '14px', fontWeight: '500', marginLeft: 'auto' }}>Next Step →</button> : <button onClick={handleSubmit} style={{ padding: '12px 30px', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', border: 'none', borderRadius: '30px', cursor: 'pointer', fontSize: '14px', fontWeight: '500', marginLeft: 'auto' }}>Complete Registration 🚀</button>}
        </div>
      )}

      <style>{`
        @keyframes bounceIn {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default WorkerOnboarding;