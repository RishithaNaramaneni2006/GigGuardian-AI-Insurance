import React, { useState } from 'react';

// ✅ Import logos from your assets folder
import zomatoLogo from '../assets/logos/zomato.png';
import swiggyLogo from '../assets/logos/swiggy.png';
import zeptoLogo from '../assets/logos/zepto.png';
import amazonLogo from '../assets/logos/amazon.png';
import dunzoLogo from '../assets/logos/dunzo.png';
import blinkitLogo from '../assets/logos/blinkit.png';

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

  // ✅ Platforms with imported PNG logos
  const platforms = [
    { name: 'Zomato', logo: zomatoLogo, color: '#ff4757' },
    { name: 'Swiggy', logo: swiggyLogo, color: '#fc8019' },
    { name: 'Zepto', logo: zeptoLogo, color: '#7c3aed' },
    { name: 'Amazon', logo: amazonLogo, color: '#ff9900' },
    { name: 'Dunzo', logo: dunzoLogo, color: '#00a8e1' },
    { name: 'Blinkit', logo: blinkitLogo, color: '#facc15' }
  ];

  const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata',
    'Hyderabad', 'Pune', 'Ahmedabad', 'Vijayawada', 'Guntur',
    'Visakhapatnam', 'Tirupati', 'Warangal', 'Coimbatore'
  ];

  const vehicleTypes = [
    { name: 'Bicycle', icon: '🚲' },
    { name: 'Scooter', icon: '🛵' },
    { name: 'Motorcycle', icon: '🏍️' },
    { name: 'Walking', icon: '🚶' }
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
      if (!formData.fullName) newErrors.fullName = 'Full name required';
      if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Enter valid 10-digit phone number';
      if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter valid email';
      if (!/^\d{12}$/.test(formData.aadharNumber)) newErrors.aadharNumber = 'Enter 12-digit Aadhar number';
    }

    if (step === 2) {
      if (!formData.platform) newErrors.platform = 'Select a delivery platform';
      if (!formData.city) newErrors.city = 'Select your city';
      if (!formData.area) newErrors.area = 'Enter your work area';
    }

    if (step === 3) {
      if (!formData.weeklyEarnings) newErrors.weeklyEarnings = 'Enter weekly earnings';
      if (formData.weeklyEarnings && formData.weeklyEarnings <= 0) newErrors.weeklyEarnings = 'Enter valid earnings amount';
      if (formData.bankAccount && !/^\d{9,18}$/.test(formData.bankAccount)) newErrors.bankAccount = 'Invalid account number';
      if (formData.ifscCode && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(formData.ifscCode)) newErrors.ifscCode = 'Invalid IFSC code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep()) {
      setWorkerData(formData);
      setStep(4);
    }
  };

  // Step 1: Personal Information
  const renderStep1 = () => (
    <div>
      <h2 style={{ marginBottom: '20px' }}>📋 Personal Information</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Full Name *</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
          />
          {errors.fullName && <p style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.fullName}</p>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            maxLength="10"
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
          />
          {errors.phone && <p style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.phone}</p>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
          />
          {errors.email && <p style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.email}</p>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Aadhar Number *</label>
          <input
            type="text"
            name="aadharNumber"
            value={formData.aadharNumber}
            onChange={handleChange}
            placeholder="12-digit Aadhar number"
            maxLength="12"
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
          />
          {errors.aadharNumber && <p style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.aadharNumber}</p>}
        </div>
      </div>
    </div>
  );

  // Step 2: Work Details with Logo Selection
  const renderStep2 = () => (
    <div>
      <h2 style={{ marginBottom: '20px' }}>🏢 Work Details</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '10px', fontWeight: '500' }}>Select Platform *</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
          {platforms.map(platform => (
            <button
              key={platform.name}
              type="button"
              onClick={() => setFormData({ ...formData, platform: platform.name })}
              style={{
                padding: '15px',
                borderRadius: '12px',
                border: formData.platform === platform.name ? `2px solid ${platform.color}` : '2px solid #ddd',
                background: formData.platform === platform.name ? `${platform.color}10` : '#fff',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <img
                src={platform.logo}
                alt={platform.name}
                style={{ width: '60px', height: '60px', objectFit: 'contain' }}
              />
              <div style={{ fontWeight: '500', color: formData.platform === platform.name ? platform.color : '#333' }}>
                {platform.name}
              </div>
            </button>
          ))}
        </div>
        {errors.platform && <p style={{ color: 'red', fontSize: '14px', marginTop: '10px' }}>{errors.platform}</p>}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>City *</label>
        <select
          name="city"
          value={formData.city}
          onChange={handleChange}
          style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
        >
          <option value="">Select City</option>
          {cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
        {errors.city && <p style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.city}</p>}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Area/Locality *</label>
        <input
          type="text"
          name="area"
          value={formData.area}
          onChange={handleChange}
          placeholder="e.g., Andheri East, Koramangala"
          style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
        />
        {errors.area && <p style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.area}</p>}
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '10px', fontWeight: '500' }}>Vehicle Type</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {vehicleTypes.map(vehicle => (
            <button
              key={vehicle.name}
              type="button"
              onClick={() => setFormData({ ...formData, vehicleType: vehicle.name })}
              style={{
                padding: '10px',
                borderRadius: '8px',
                border: formData.vehicleType === vehicle.name ? '2px solid #4CAF50' : '2px solid #ddd',
                background: formData.vehicleType === vehicle.name ? '#e8f5e9' : '#fff',
                cursor: 'pointer',
                fontSize: '16px',
                transition: 'all 0.2s ease'
              }}
            >
              <span style={{ fontSize: '24px', display: 'block' }}>{vehicle.icon}</span>
              {vehicle.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // Step 3: Financial Information
  const renderStep3 = () => (
    <div>
      <h2 style={{ marginBottom: '20px' }}>💰 Financial Information</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Weekly Earnings (₹) *</label>
          <input
            type="number"
            name="weeklyEarnings"
            value={formData.weeklyEarnings}
            onChange={handleChange}
            placeholder="e.g., 5000"
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
          />
          {errors.weeklyEarnings && <p style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.weeklyEarnings}</p>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Working Days per Week</label>
          <select
            name="workingDays"
            value={formData.workingDays}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
          >
            <option value="">Select days</option>
            {[1,2,3,4,5,6,7].map(day => (
              <option key={day} value={day}>{day} day{day > 1 ? 's' : ''}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Average Orders per Day</label>
          <input
            type="number"
            name="averageOrders"
            value={formData.averageOrders}
            onChange={handleChange}
            placeholder="e.g., 15"
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Bank Account Number (Optional)</label>
          <input
            type="text"
            name="bankAccount"
            value={formData.bankAccount}
            onChange={handleChange}
            placeholder="Enter bank account number"
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
          />
          {errors.bankAccount && <p style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.bankAccount}</p>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>IFSC Code (Optional)</label>
          <input
            type="text"
            name="ifscCode"
            value={formData.ifscCode}
            onChange={handleChange}
            placeholder="e.g., SBIN0001234"
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
          />
          {errors.ifscCode && <p style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>{errors.ifscCode}</p>}
        </div>
      </div>
    </div>
  );

  // Step 4: Success Screen
  const renderStep4 = () => (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <div style={{ fontSize: '64px', marginBottom: '20px' }}>🎉</div>
      <h2 style={{ marginBottom: '10px' }}>Onboarding Complete!</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>Thank you for joining our platform. Your information has been submitted successfully.</p>
      <div style={{ 
        background: '#f5f5f5', 
        padding: '20px', 
        borderRadius: '12px', 
        marginTop: '20px',
        textAlign: 'left'
      }}>
        <h3 style={{ marginBottom: '15px' }}>Summary:</h3>
        <p><strong>Name:</strong> {formData.fullName}</p>
        <p><strong>Platform:</strong> {formData.platform}</p>
        <p><strong>City:</strong> {formData.city}</p>
        <p><strong>Area:</strong> {formData.area}</p>
        <p><strong>Vehicle:</strong> {formData.vehicleType || 'Not specified'}</p>
        <p><strong>Weekly Earnings:</strong> ₹{formData.weeklyEarnings}</p>
        {formData.workingDays && <p><strong>Working Days:</strong> {formData.workingDays} days/week</p>}
        {formData.averageOrders && <p><strong>Average Orders:</strong> {formData.averageOrders} per day</p>}
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: '900px', margin: 'auto', padding: '20px' }}>
      {/* Progress Bar */}
      <div style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          {[1, 2, 3].map(stepNum => (
            <div key={stepNum} style={{ textAlign: 'center', flex: 1 }}>
              <div style={{
                width: '35px',
                height: '35px',
                borderRadius: '50%',
                background: step >= stepNum ? '#4CAF50' : '#e0e0e0',
                color: 'white',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '8px',
                fontWeight: 'bold'
              }}>
                {stepNum}
              </div>
              <div style={{ fontSize: '12px', color: step >= stepNum ? '#4CAF50' : '#999' }}>
                {stepNum === 1 && 'Personal'}
                {stepNum === 2 && 'Work'}
                {stepNum === 3 && 'Financial'}
              </div>
            </div>
          ))}
        </div>
        <div style={{ height: '4px', background: '#e0e0e0', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            background: '#4CAF50',
            borderRadius: '2px',
            width: `${((step - 1) / 3) * 100}%`,
            transition: 'width 0.3s ease'
          }} />
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}

        {step !== 4 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
            {step > 1 && (
              <button
                type="button"
                onClick={prevStep}
                style={{
                  padding: '12px 24px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  background: '#fff',
                  cursor: 'pointer',
                  fontSize: '16px',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.background = '#f5f5f5'}
                onMouseLeave={(e) => e.target.style.background = '#fff'}
              >
                ← Back
              </button>
            )}
            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                style={{
                  padding: '12px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#4CAF50',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '16px',
                  marginLeft: 'auto',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.background = '#45a049'}
                onMouseLeave={(e) => e.target.style.background = '#4CAF50'}
              >
                Next →
              </button>
            ) : (
              <button
                type="submit"
                style={{
                  padding: '12px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#4CAF50',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '16px',
                  marginLeft: 'auto',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.background = '#45a049'}
                onMouseLeave={(e) => e.target.style.background = '#4CAF50'}
              >
                Submit
              </button>
            )}
          </div>
        )}
      </form>
    </div>
  );
};

export default WorkerOnboarding;