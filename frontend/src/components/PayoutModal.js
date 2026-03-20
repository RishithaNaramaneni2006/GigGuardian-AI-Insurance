import React, { useState } from 'react';
import { 
  validateBankAccount, 
  validateUPI, 
  initiateBankTransfer, 
  initiateUPIPayment,
  formatIndianRupee
} from '../services/paymentService';

const PayoutModal = ({ claim, workerData, onClose, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('bank');
  const [upiId, setUpiId] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [confirmAccount, setConfirmAccount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  const [bankDetails, setBankDetails] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState('');

  // Real UPI Apps with authentic formats
  const upiApps = [
    { 
      name: 'Google Pay', 
      format: '@okhdfcbank',
      example: '9876543210@okhdfcbank',
      placeholder: '9876543210@okhdfcbank',
      logo: 'G',
      logoBg: '#4285f4',
      color: '#4285f4',
      bgColor: '#e8f0fe',
      brandColor: '#1a73e8'
    },
    { 
      name: 'PhonePe', 
      format: '@ybl',
      example: '9876543210@ybl',
      placeholder: '9876543210@ybl',
      logo: 'P',
      logoBg: '#5f259f',
      color: '#5f259f',
      bgColor: '#ede7f6',
      brandColor: '#6739b7'
    },
    { 
      name: 'Paytm', 
      format: '@paytm',
      example: '9876543210@paytm',
      placeholder: '9876543210@paytm',
      logo: 'P',
      logoBg: '#00baf2',
      color: '#00baf2',
      bgColor: '#e1f5fe',
      brandColor: '#00baf2'
    },
    { 
      name: 'Amazon Pay', 
      format: '@apl',
      example: '9876543210@apl',
      placeholder: '9876543210@apl',
      logo: 'A',
      logoBg: '#ff9900',
      color: '#ff9900',
      bgColor: '#fff3e0',
      brandColor: '#ff9900'
    },
    { 
      name: 'BHIM', 
      format: '@upi',
      example: '9876543210@upi',
      placeholder: '9876543210@upi',
      logo: 'B',
      logoBg: '#1e3a8a',
      color: '#1e3a8a',
      bgColor: '#e3f2fd',
      brandColor: '#004c97'
    },
    { 
      name: 'SBI Pay', 
      format: '@sbi',
      example: '9876543210@sbi',
      placeholder: '9876543210@sbi',
      logo: 'S',
      logoBg: '#1e3a8a',
      color: '#1e3a8a',
      bgColor: '#e3f2fd',
      brandColor: '#004c97'
    },
    { 
      name: 'Axis Bank', 
      format: '@axisbank',
      example: '9876543210@axisbank',
      placeholder: '9876543210@axisbank',
      logo: 'A',
      logoBg: '#ec1c24',
      color: '#ec1c24',
      bgColor: '#ffebee',
      brandColor: '#ec1c24'
    },
    { 
      name: 'ICICI Bank', 
      format: '@icici',
      example: '9876543210@icici',
      placeholder: '9876543210@icici',
      logo: 'I',
      logoBg: '#f58220',
      color: '#f58220',
      bgColor: '#fff3e0',
      brandColor: '#f58220'
    },
    { 
      name: 'HDFC Bank', 
      format: '@hdfcbank',
      example: '9876543210@hdfcbank',
      placeholder: '9876543210@hdfcbank',
      logo: 'H',
      logoBg: '#004d73',
      color: '#004d73',
      bgColor: '#e1f5fe',
      brandColor: '#004d73'
    }
  ];

  const handleUPIAppSelect = (app) => {
    // Use the worker's phone number if available, otherwise use a demo number
    const demoPhone = workerData?.phone || '9876543210';
    const formattedUpi = `${demoPhone}${app.format}`;
    setUpiId(formattedUpi);
    setPhoneNumber(demoPhone);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (paymentMethod === 'bank') {
      if (!accountNumber || !ifsc) {
        setError('Please fill all bank details');
        return;
      }
      if (accountNumber !== confirmAccount) {
        setError('Account numbers do not match');
        return;
      }
      
      const validation = validateBankAccount(accountNumber, ifsc);
      if (!validation.valid) {
        setError(validation.message);
        return;
      }
      setBankDetails(validation.bankDetails);
    }
    
    if (paymentMethod === 'upi') {
      if (!upiId) {
        setError('Please enter UPI ID or select a UPI app');
        return;
      }
      if (!validateUPI(upiId)) {
        setError('Invalid UPI ID format. Format: mobilenumber@bank (e.g., 9876543210@okhdfcbank)');
        return;
      }
    }
    
    setIsProcessing(true);
    
    try {
      let result;
      if (paymentMethod === 'bank') {
        result = await initiateBankTransfer({
          accountNumber,
          ifsc,
          amount: claim.amount,
          workerName: workerData?.name || 'Worker',
          workerId: workerData?.id,
          claimId: claim.id
        });
      } else {
        result = await initiateUPIPayment({
          upiId,
          amount: claim.amount,
          workerName: workerData?.name || 'Worker',
          workerId: workerData?.id,
          claimId: claim.id
        });
      }
      
      if (result.success) {
        setSuccess(true);
        setTransactionId(result.transactionId);
        if (onSuccess) onSuccess(result);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (success) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}>
        <div style={{
          background: 'white',
          borderRadius: '24px',
          maxWidth: '450px',
          width: '90%',
          padding: '30px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '15px' }}>✅</div>
          <h3 style={{ marginBottom: '10px' }}>Payout Initiated!</h3>
          <p style={{ color: '#666', marginBottom: '15px' }}>
            ₹{claim.amount} will be credited to your {paymentMethod === 'bank' ? 'bank account' : 'UPI ID'} within {paymentMethod === 'bank' ? '2-3 business days' : 'minutes'}.
          </p>
          <div style={{
            background: '#f5f7fb',
            padding: '12px',
            borderRadius: '12px',
            marginBottom: '20px'
          }}>
            <p style={{ fontSize: '12px', color: '#666' }}>Transaction ID</p>
            <p style={{ fontWeight: 'bold', color: '#1a237e' }}>{transactionId}</p>
            {paymentMethod === 'bank' && bankDetails && (
              <p style={{ fontSize: '11px', color: '#666', marginTop: '8px' }}>
                {bankDetails.bankName} - {bankDetails.branch}
              </p>
            )}
            {paymentMethod === 'upi' && (
              <p style={{ fontSize: '11px', color: '#666', marginTop: '8px' }}>
                UPI ID: {upiId}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              padding: '12px 30px',
              background: '#1a237e',
              color: 'white',
              border: 'none',
              borderRadius: '30px',
              cursor: 'pointer',
              width: '100%'
            }}
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: 'white',
        borderRadius: '24px',
        maxWidth: '650px',
        width: '90%',
        padding: '30px',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '22px', color: '#1a237e' }}>💰 Claim Payout</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>×</button>
        </div>
        
        <div style={{ background: '#e8f5e9', padding: '15px', borderRadius: '12px', marginBottom: '20px', textAlign: 'center' }}>
          <p style={{ fontSize: '12px', color: '#666' }}>Claim Amount</p>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#4caf50' }}>₹{claim.amount}</p>
          <p style={{ fontSize: '11px', color: '#999' }}>{claim.type} - {claim.timestamp}</p>
        </div>

        {/* Payment Method Selector */}
        <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
          <button
            onClick={() => setPaymentMethod('bank')}
            style={{
              flex: 1,
              padding: '12px',
              background: paymentMethod === 'bank' ? '#1a237e' : '#f0f0f0',
              color: paymentMethod === 'bank' ? 'white' : '#666',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'all 0.2s'
            }}
          >
            🏦 Bank Transfer
          </button>
          <button
            onClick={() => setPaymentMethod('upi')}
            style={{
              flex: 1,
              padding: '12px',
              background: paymentMethod === 'upi' ? '#1a237e' : '#f0f0f0',
              color: paymentMethod === 'upi' ? 'white' : '#666',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'all 0.2s'
            }}
          >
            📱 UPI Payment
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {paymentMethod === 'bank' && (
            <>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Account Number</label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder="Enter bank account number"
                  style={{ width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '12px' }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Confirm Account Number</label>
                <input
                  type="text"
                  value={confirmAccount}
                  onChange={(e) => setConfirmAccount(e.target.value)}
                  placeholder="Re-enter account number"
                  style={{ width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '12px' }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>IFSC Code</label>
                <input
                  type="text"
                  value={ifsc}
                  onChange={(e) => setIfsc(e.target.value.toUpperCase())}
                  placeholder="e.g., SBIN0001234"
                  style={{ width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '12px' }}
                />
                <p style={{ fontSize: '10px', color: '#999', marginTop: '5px' }}>
                  Try: SBIN0001234 (SBI), HDFC0005678 (HDFC), ICIC0009012 (ICICI)
                </p>
              </div>
            </>
          )}

          {paymentMethod === 'upi' && (
            <>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>UPI ID</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="e.g., 9876543210@okhdfcbank"
                  style={{ width: '100%', padding: '12px', border: '2px solid #e0e0e0', borderRadius: '12px' }}
                />
                <p style={{ fontSize: '10px', color: '#999', marginTop: '5px' }}>
                  Format: <strong>mobilenumber@bankname</strong> (e.g., 9876543210@okhdfcbank)
                </p>
              </div>

              {/* UPI Apps Grid */}
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '12px', fontSize: '13px', fontWeight: '500', color: '#333' }}>
                  📱 Select UPI App (Click to auto-fill with your mobile number)
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  {upiApps.map((app, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleUPIAppSelect(app)}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '14px 8px',
                        background: upiId.includes(app.format) ? app.bgColor : 'white',
                        border: upiId.includes(app.format) ? `2px solid ${app.color}` : '2px solid #e0e0e0',
                        borderRadius: '16px',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        boxShadow: upiId.includes(app.format) ? `0 4px 12px ${app.color}40` : 'none'
                      }}
                      onMouseEnter={(e) => {
                        if (!upiId.includes(app.format)) {
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!upiId.includes(app.format)) {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }
                      }}
                    >
                      <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        background: app.logoBg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '24px',
                        fontWeight: 'bold',
                        color: 'white'
                      }}>
                        {app.logo}
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: '500', color: '#333' }}>{app.name}</span>
                      <span style={{ fontSize: '9px', color: '#999' }}>{app.format}</span>
                      {upiId.includes(app.format) && (
                        <span style={{ fontSize: '10px', fontWeight: 'bold', color: app.color }}>✓ Selected</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Demo UPI IDs */}
              <div style={{
                background: '#f5f7fb',
                padding: '12px',
                borderRadius: '12px',
                marginBottom: '15px'
              }}>
                <p style={{ fontSize: '11px', color: '#666', marginBottom: '8px' }}>💡 <strong>Quick Demo UPI IDs (Click to use):</strong></p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <code 
                    onClick={() => setUpiId('9876543210@okhdfcbank')}
                    style={{ background: '#e0e0e0', padding: '4px 10px', borderRadius: '16px', fontSize: '10px', cursor: 'pointer' }}
                  >
                    9876543210@okhdfcbank
                  </code>
                  <code 
                    onClick={() => setUpiId('9876543210@ybl')}
                    style={{ background: '#e0e0e0', padding: '4px 10px', borderRadius: '16px', fontSize: '10px', cursor: 'pointer' }}
                  >
                    9876543210@ybl
                  </code>
                  <code 
                    onClick={() => setUpiId('9876543210@paytm')}
                    style={{ background: '#e0e0e0', padding: '4px 10px', borderRadius: '16px', fontSize: '10px', cursor: 'pointer' }}
                  >
                    9876543210@paytm
                  </code>
                  <code 
                    onClick={() => setUpiId('9876543210@sbi')}
                    style={{ background: '#e0e0e0', padding: '4px 10px', borderRadius: '16px', fontSize: '10px', cursor: 'pointer' }}
                  >
                    9876543210@sbi
                  </code>
                  <code 
                    onClick={() => setUpiId('9876543210@axisbank')}
                    style={{ background: '#e0e0e0', padding: '4px 10px', borderRadius: '16px', fontSize: '10px', cursor: 'pointer' }}
                  >
                    9876543210@axisbank
                  </code>
                </div>
              </div>

              {/* Selected UPI Preview */}
              {upiId && (
                <div style={{
                  background: '#e8f5e9',
                  padding: '12px 15px',
                  borderRadius: '12px',
                  marginBottom: '15px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  border: '1px solid #4caf50'
                }}>
                  <span style={{ fontSize: '24px' }}>✅</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '11px', color: '#666' }}>Your UPI ID</p>
                    <p style={{ fontWeight: 'bold', color: '#2e7d32', fontSize: '13px' }}>{upiId}</p>
                  </div>
                </div>
              )}
            </>
          )}

          {error && (
            <div style={{ background: '#ffebee', color: '#f44336', padding: '12px', borderRadius: '8px', marginBottom: '15px', fontSize: '12px' }}>
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isProcessing}
            style={{
              width: '100%',
              padding: '14px',
              background: 'linear-gradient(135deg, #4caf50, #45a049)',
              color: 'white',
              border: 'none',
              borderRadius: '30px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: isProcessing ? 'not-allowed' : 'pointer',
              opacity: isProcessing ? 0.7 : 1,
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => !isProcessing && (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={(e) => !isProcessing && (e.currentTarget.style.transform = 'translateY(0)')}
          >
            {isProcessing ? 'Processing...' : `Receive ₹${claim.amount}`}
          </button>
        </form>

        <div style={{ marginTop: '20px', padding: '12px', background: '#e3f2fd', borderRadius: '12px', fontSize: '11px', color: '#1565c0', textAlign: 'center' }}>
          💡 <strong>UPI Format:</strong> <strong>mobilenumber@bankname</strong> (e.g., 9876543210@okhdfcbank for Google Pay, 9876543210@ybl for PhonePe, 9876543210@paytm for Paytm)
        </div>
      </div>
    </div>
  );
};

export default PayoutModal;