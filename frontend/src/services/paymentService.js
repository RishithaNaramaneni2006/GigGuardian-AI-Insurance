// src/services/paymentService.js
// Complete Payment Service for GigGuardian AI - Frontend Demo Version
// Mock implementation for Guidewire DEVTrails 2026 submission

// ==================== MOCK BANK DATABASE ====================
// Sample IFSC codes for demonstration
const bankDatabase = {
  'SBIN0001234': { 
    bankName: 'State Bank of India', 
    ifsc: 'SBIN0001234', 
    branch: 'Main Branch, Mumbai',
    city: 'Mumbai',
    micr: '400002002'
  },
  'SBIN0005678': { 
    bankName: 'State Bank of India', 
    ifsc: 'SBIN0005678', 
    branch: 'Vijayawada Main',
    city: 'Vijayawada',
    micr: '520002002'
  },
  'HDFC0001234': { 
    bankName: 'HDFC Bank', 
    ifsc: 'HDFC0001234', 
    branch: 'Andheri East, Mumbai',
    city: 'Mumbai',
    micr: '400240002'
  },
  'HDFC0005678': { 
    bankName: 'HDFC Bank', 
    ifsc: 'HDFC0005678', 
    branch: 'Guntur Main',
    city: 'Guntur',
    micr: '522240002'
  },
  'ICIC0009012': { 
    bankName: 'ICICI Bank', 
    ifsc: 'ICIC0009012', 
    branch: 'Banjara Hills, Hyderabad',
    city: 'Hyderabad',
    micr: '500229002'
  },
  'ICIC0003456': { 
    bankName: 'ICICI Bank', 
    ifsc: 'ICIC0003456', 
    branch: 'Visakhapatnam',
    city: 'Visakhapatnam',
    micr: '530229002'
  },
  'KARB0000456': { 
    bankName: 'Karnataka Bank', 
    ifsc: 'KARB0000456', 
    branch: 'Indiranagar, Bangalore',
    city: 'Bangalore',
    micr: '560052002'
  },
  'UBIN0567890': { 
    bankName: 'Union Bank', 
    ifsc: 'UBIN0567890', 
    branch: 'Benz Circle, Vijayawada',
    city: 'Vijayawada',
    micr: '520026002'
  },
  'CNRB0012345': { 
    bankName: 'Canara Bank', 
    ifsc: 'CNRB0012345', 
    branch: 'Guntur Main',
    city: 'Guntur',
    micr: '522015002'
  },
  'ANDB0001234': { 
    bankName: 'Andhra Bank', 
    ifsc: 'ANDB0001234', 
    branch: 'M G Road, Vijayawada',
    city: 'Vijayawada',
    micr: '520011002'
  },
  'SYNB0003344': { 
    bankName: 'Syndicate Bank', 
    ifsc: 'SYNB0003344', 
    branch: 'Tirupati Main',
    city: 'Tirupati',
    micr: '517025002'
  },
  'YESB0001234': { 
    bankName: 'Yes Bank', 
    ifsc: 'YESB0001234', 
    branch: 'Kukatpally, Hyderabad',
    city: 'Hyderabad',
    micr: '500532002'
  },
  'AXIS0007890': { 
    bankName: 'Axis Bank', 
    ifsc: 'AXIS0007890', 
    branch: 'Rajahmundry',
    city: 'Rajahmundry',
    micr: '533211002'
  },
  'PUNB0012345': { 
    bankName: 'Punjab National Bank', 
    ifsc: 'PUNB0012345', 
    branch: 'Delhi Main',
    city: 'Delhi',
    micr: '110024002'
  }
};

// ==================== VALIDATION FUNCTIONS ====================

// UPI ID validation (format: username@bankname)
const validateUPI = (upiId) => {
  if (!upiId) return false;
  const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;
  const isValid = upiRegex.test(upiId);
  
  // Provide helpful feedback
  if (!isValid && upiId.includes('@')) {
    return false;
  }
  return isValid;
};

// IFSC code validation (format: 4 letters + 0 + 6 digits)
const validateIFSC = (ifsc) => {
  if (!ifsc) return false;
  const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
  return ifscRegex.test(ifsc);
};

// Bank account validation
const validateBankAccount = (accountNumber, ifsc) => {
  // Check account number
  if (!accountNumber) {
    return { valid: false, message: 'Account number is required' };
  }
  if (accountNumber.length < 9 || accountNumber.length > 18) {
    return { valid: false, message: 'Account number must be between 9 and 18 digits' };
  }
  if (!/^\d+$/.test(accountNumber)) {
    return { valid: false, message: 'Account number should contain only digits' };
  }
  
  // Check IFSC code
  if (!ifsc) {
    return { valid: false, message: 'IFSC code is required' };
  }
  if (!validateIFSC(ifsc)) {
    return { valid: false, message: 'Invalid IFSC code format (e.g., SBIN0001234)' };
  }
  
  // Check if IFSC exists in database
  if (!bankDatabase[ifsc]) {
    return { 
      valid: false, 
      message: 'IFSC code not recognized. Try: SBIN0001234, HDFC0005678, ICIC0009012' 
    };
  }
  
  return { 
    valid: true, 
    bankDetails: bankDatabase[ifsc],
    message: 'Bank account verified successfully'
  };
};

// Get UPI suggestions
const getUPISuggestions = () => {
  return [
    { bank: 'Google Pay', suffix: '@okhdfcbank', example: 'username@okhdfcbank' },
    { bank: 'PhonePe', suffix: '@ybl', example: 'username@ybl' },
    { bank: 'Paytm', suffix: '@paytm', example: 'username@paytm' },
    { bank: 'Amazon Pay', suffix: '@apl', example: 'username@apl' },
    { bank: 'SBI Pay', suffix: '@sbi', example: 'username@sbi' },
    { bank: 'Axis Bank', suffix: '@axisbank', example: 'username@axisbank' }
  ];
};

// ==================== PAYMENT FUNCTIONS ====================

// Initiate bank transfer (mock)
const initiateBankTransfer = async (paymentDetails) => {
  const { accountNumber, ifsc, amount, workerName, workerId, claimId } = paymentDetails;
  
  // Validate inputs
  if (!amount || amount <= 0) {
    return {
      success: false,
      message: 'Invalid amount',
      transactionId: null
    };
  }
  
  // Validate account
  const validation = validateBankAccount(accountNumber, ifsc);
  if (!validation.valid) {
    return {
      success: false,
      message: validation.message,
      transactionId: null
    };
  }

  // Simulate API delay (1.5 seconds)
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Generate unique transaction ID
  const timestamp = Date.now();
  const randomNum = Math.floor(Math.random() * 10000);
  const transactionId = `BANK${timestamp}${randomNum}`;
  
  // Log for debugging
  console.log(`[Bank Transfer] Processing payout of ₹${amount} to ${workerName || 'Worker'} (${workerId || 'N/A'})`);
  console.log(`[Bank Transfer] Account: ${accountNumber}, IFSC: ${ifsc}, Bank: ${validation.bankDetails?.bankName}`);
  console.log(`[Bank Transfer] Transaction ID: ${transactionId}`);
  
  return {
    success: true,
    message: 'Payout initiated successfully! Money will be credited within 2-3 business days.',
    transactionId: transactionId,
    bankDetails: validation.bankDetails,
    amount: amount,
    timestamp: new Date().toLocaleString(),
    paymentMethod: 'bank',
    estimatedTime: '2-3 business days'
  };
};

// Initiate UPI payment (mock)
const initiateUPIPayment = async (paymentDetails) => {
  const { upiId, amount, workerName, workerId, claimId } = paymentDetails;
  
  // Validate inputs
  if (!amount || amount <= 0) {
    return {
      success: false,
      message: 'Invalid amount',
      transactionId: null
    };
  }
  
  // Validate UPI ID
  if (!upiId) {
    return {
      success: false,
      message: 'UPI ID is required',
      transactionId: null
    };
  }
  
  if (!validateUPI(upiId)) {
    return {
      success: false,
      message: 'Invalid UPI ID format. Format: username@bank (e.g., user@okhdfcbank)',
      transactionId: null
    };
  }
  
  // Simulate API delay (1 second)
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Generate unique transaction ID
  const timestamp = Date.now();
  const randomNum = Math.floor(Math.random() * 10000);
  const transactionId = `UPI${timestamp}${randomNum}`;
  
  // Extract UPI provider
  const upiProvider = upiId.split('@')[1] || 'unknown';
  
  console.log(`[UPI Payment] Processing payout of ₹${amount} to ${upiId} (${upiProvider})`);
  console.log(`[UPI Payment] Worker: ${workerName || 'Worker'} (${workerId || 'N/A'})`);
  console.log(`[UPI Payment] Transaction ID: ${transactionId}`);
  
  return {
    success: true,
    message: 'UPI payment initiated! Amount will be credited instantly.',
    transactionId: transactionId,
    upiId: upiId,
    upiProvider: upiProvider,
    amount: amount,
    timestamp: new Date().toLocaleString(),
    paymentMethod: 'upi',
    estimatedTime: 'Instant (within minutes)'
  };
};

// Get payout status (mock)
const getPayoutStatus = async (transactionId) => {
  if (!transactionId) {
    return {
      success: false,
      message: 'Transaction ID is required'
    };
  }
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Determine status based on transaction ID prefix
  let status = 'Processing';
  let message = 'Your payout is being processed';
  let estimatedTime = '2-3 business days';
  
  if (transactionId.startsWith('UPI')) {
    // UPI payments are usually instant
    status = 'Completed';
    message = 'Amount credited to your UPI ID successfully';
    estimatedTime = 'Completed';
  } else if (transactionId.startsWith('BANK')) {
    // Bank transfers take time
    const random = Math.random();
    if (random < 0.3) {
      status = 'Completed';
      message = 'Amount credited to your bank account';
      estimatedTime = 'Completed';
    } else if (random < 0.6) {
      status = 'Processing';
      message = 'Your payout is being processed by the bank';
      estimatedTime = '2-3 business days';
    } else {
      status = 'Pending';
      message = 'Payout request received, awaiting bank confirmation';
      estimatedTime = '1-2 business days';
    }
  }
  
  return {
    success: true,
    transactionId: transactionId,
    status: status,
    message: message,
    estimatedTime: estimatedTime,
    timestamp: new Date().toLocaleString()
  };
};

// Get bank details from IFSC
const getBankDetails = (ifsc) => {
  if (!ifsc) {
    return { success: false, message: 'IFSC code is required' };
  }
  
  const normalizedIfsc = ifsc.toUpperCase();
  if (bankDatabase[normalizedIfsc]) {
    return { 
      success: true, 
      bankDetails: bankDatabase[normalizedIfsc],
      message: 'Bank details found'
    };
  }
  return { 
    success: false, 
    message: 'IFSC code not found. Try: SBIN0001234, HDFC0005678, ICIC0009012' 
  };
};

// Format amount in Indian Rupees (₹)
const formatIndianRupee = (amount) => {
  if (amount === undefined || amount === null) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

// Format amount with decimal (for exact amounts)
const formatIndianRupeeDecimal = (amount) => {
  if (amount === undefined || amount === null) return '₹0.00';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
};

// Get all available banks (for dropdown)
const getAvailableBanks = () => {
  const banks = [];
  const seenBanks = new Set();
  
  Object.values(bankDatabase).forEach(bank => {
    if (!seenBanks.has(bank.bankName)) {
      seenBanks.add(bank.bankName);
      banks.push({
        name: bank.bankName,
        ifsc: bank.ifsc,
        branch: bank.branch,
        city: bank.city
      });
    }
  });
  
  return banks;
};

// Get banks by city
const getBanksByCity = (city) => {
  return Object.values(bankDatabase).filter(bank => 
    bank.city && bank.city.toLowerCase() === city.toLowerCase()
  );
};

// ==================== EXPORTS ====================

export {
  // Validation functions
  validateUPI,
  validateIFSC,
  validateBankAccount,
  
  // Payment functions
  initiateBankTransfer,
  initiateUPIPayment,
  getPayoutStatus,
  
  // Bank info functions
  getBankDetails,
  getAvailableBanks,
  getBanksByCity,
  getUPISuggestions,
  
  // Formatting functions
  formatIndianRupee,
  formatIndianRupeeDecimal,
  
  // Database (for debugging)
  bankDatabase
};