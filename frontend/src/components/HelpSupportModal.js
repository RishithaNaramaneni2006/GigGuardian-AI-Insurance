import React, { useState } from 'react';

const HelpSupportModal = ({ user, onClose }) => {
  const [activeTab, setActiveTab] = useState('faq');
  const [contactForm, setContactForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    subject: '',
    message: '',
    priority: 'normal'
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const faqs = [
    {
      id: 1,
      question: 'How do I file a claim?',
      answer: 'Claims are automatically triggered when weather conditions exceed thresholds (35°C, 40°C, 45°C, 50mm rainfall, or AQI >200). You can also manually check for triggers in the Claims tab.',
      category: 'claims'
    },
    {
      id: 2,
      question: 'How long does it take to receive payout?',
      answer: 'Payouts are processed within 24-72 hours after claim confirmation. Premium Protect offers instant payouts, Safe Rider within 24 hours, and Basic Shield within 3-5 days.',
      category: 'payments'
    },
    {
      id: 3,
      question: 'What weather conditions are covered?',
      answer: 'We cover Extreme Heat (>45°C), Very Hot (>40°C), Hot Weather (>35°C), Heavy Rainfall (>50mm), and Poor Air Quality (AQI >200).',
      category: 'coverage'
    },
    {
      id: 4,
      question: 'Can I change my insurance plan?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time from the Policy Management tab. Changes take effect from the next billing cycle.',
      category: 'policy'
    },
    {
      id: 5,
      question: 'What if I don\'t have a bank account?',
      answer: 'You can receive payouts via UPI ID. We support all major UPI apps including Google Pay, PhonePe, Paytm, and BHIM.',
      category: 'payments'
    },
    {
      id: 6,
      question: 'How is my premium calculated?',
      answer: 'Premium is calculated based on your weekly earnings, location, platform, and weather risk factors. Higher risk areas have slightly higher premiums.',
      category: 'policy'
    },
    {
      id: 7,
      question: 'What documents do I need for onboarding?',
      answer: 'You need your Aadhar number, bank account details, and basic personal information. No physical documents required!',
      category: 'onboarding'
    },
    {
      id: 8,
      question: 'Is there any fraud detection?',
      answer: 'Yes! Our AI-powered system detects location mismatches, duplicate claims, and unusual patterns to prevent fraud.',
      category: 'security'
    }
  ];

  const contactMethods = [
    { icon: '📞', title: 'Phone Support', details: '1800-123-4567', timing: '24/7 Available', action: 'Call Now' },
    { icon: '💬', title: 'WhatsApp', details: '+91 98765 43210', timing: '9 AM - 9 PM', action: 'Chat Now' },
    { icon: '📧', title: 'Email', details: 'support@gigguardian.ai', timing: 'Response within 24h', action: 'Send Email' },
    { icon: '📱', title: 'Live Chat', details: 'Chat with agent', timing: '9 AM - 6 PM', action: 'Start Chat' }
  ];

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({
        name: user?.name || '',
        email: user?.email || '',
        subject: '',
        message: '',
        priority: 'normal'
      });
      alert('Your message has been sent! Our support team will respond within 24 hours.');
    }, 2000);
  };

  const filteredFaqs = faqs.filter(faq => {
    if (activeTab === 'faq') return true;
    return faq.category === activeTab;
  });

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
      zIndex: 2000,
      backdropFilter: 'blur(4px)'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '24px',
        maxWidth: '700px',
        width: '90%',
        maxHeight: '85vh',
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideUp 0.3s ease-out'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #1a237e, #283593)',
          padding: '20px 25px',
          borderRadius: '24px 24px 0 0',
          color: 'white'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '28px', marginBottom: '5px' }}>❓</div>
              <h2 style={{ fontSize: '20px', marginBottom: '2px' }}>Help & Support</h2>
              <p style={{ fontSize: '11px', opacity: 0.8 }}>We're here to help 24/7</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '28px' }}>🎧</div>
              <div style={{ fontSize: '10px', opacity: 0.8 }}>Live Support</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid #e0e0e0', padding: '0 20px', overflowX: 'auto' }}>
          <button
            onClick={() => setActiveTab('faq')}
            style={{
              padding: '12px 16px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'faq' ? '2px solid #1a237e' : 'none',
              color: activeTab === 'faq' ? '#1a237e' : '#666',
              cursor: 'pointer',
              fontWeight: activeTab === 'faq' ? 'bold' : 'normal',
              fontSize: '13px',
              whiteSpace: 'nowrap'
            }}
          >
            ❓ FAQ
          </button>
          <button
            onClick={() => setActiveTab('claims')}
            style={{
              padding: '12px 16px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'claims' ? '2px solid #1a237e' : 'none',
              color: activeTab === 'claims' ? '#1a237e' : '#666',
              cursor: 'pointer',
              fontWeight: activeTab === 'claims' ? 'bold' : 'normal',
              fontSize: '13px',
              whiteSpace: 'nowrap'
            }}
          >
            💰 Claims
          </button>
          <button
            onClick={() => setActiveTab('payments')}
            style={{
              padding: '12px 16px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'payments' ? '2px solid #1a237e' : 'none',
              color: activeTab === 'payments' ? '#1a237e' : '#666',
              cursor: 'pointer',
              fontWeight: activeTab === 'payments' ? 'bold' : 'normal',
              fontSize: '13px',
              whiteSpace: 'nowrap'
            }}
          >
            💸 Payments
          </button>
          <button
            onClick={() => setActiveTab('policy')}
            style={{
              padding: '12px 16px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'policy' ? '2px solid #1a237e' : 'none',
              color: activeTab === 'policy' ? '#1a237e' : '#666',
              cursor: 'pointer',
              fontWeight: activeTab === 'policy' ? 'bold' : 'normal',
              fontSize: '13px',
              whiteSpace: 'nowrap'
            }}
          >
            📋 Policy
          </button>
          <button
            onClick={() => setActiveTab('contact')}
            style={{
              padding: '12px 16px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'contact' ? '2px solid #1a237e' : 'none',
              color: activeTab === 'contact' ? '#1a237e' : '#666',
              cursor: 'pointer',
              fontWeight: activeTab === 'contact' ? 'bold' : 'normal',
              fontSize: '13px',
              whiteSpace: 'nowrap'
            }}
          >
            📧 Contact Us
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          {activeTab === 'faq' ? (
            <div>
              <h3 style={{ fontSize: '16px', marginBottom: '15px', color: '#1a237e' }}>Frequently Asked Questions</h3>
              {filteredFaqs.map(faq => (
                <div key={faq.id} style={{ marginBottom: '15px' }}>
                  <div style={{
                    background: '#f8f9fa',
                    borderRadius: '12px',
                    padding: '15px',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f0f2f5'}
                  onMouseLeave={(e) => e.currentTarget.style.background = '#f8f9fa'}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                      <span style={{ fontSize: '18px' }}>❓</span>
                      <span style={{ fontWeight: 'bold', fontSize: '13px' }}>{faq.question}</span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#666', marginLeft: '28px' }}>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : activeTab === 'contact' ? (
            <div>
              {/* Contact Methods */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '25px' }}>
                {contactMethods.map((method, idx) => (
                  <div key={idx} style={{
                    background: '#f8f9fa',
                    borderRadius: '16px',
                    padding: '15px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  onClick={() => alert(`${method.title}: ${method.details}`)}>
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>{method.icon}</div>
                    <div style={{ fontWeight: 'bold', fontSize: '14px', marginBottom: '4px' }}>{method.title}</div>
                    <div style={{ fontSize: '12px', color: '#1a237e', marginBottom: '4px' }}>{method.details}</div>
                    <div style={{ fontSize: '10px', color: '#999', marginBottom: '8px' }}>{method.timing}</div>
                    <button style={{
                      padding: '6px 12px',
                      background: '#1a237e',
                      color: 'white',
                      border: 'none',
                      borderRadius: '20px',
                      fontSize: '11px',
                      cursor: 'pointer'
                    }}>
                      {method.action}
                    </button>
                  </div>
                ))}
              </div>

              {/* Contact Form */}
              <h3 style={{ fontSize: '16px', marginBottom: '15px', color: '#1a237e' }}>Send us a message</h3>
              <form onSubmit={handleContactSubmit}>
                <div style={{ display: 'grid', gap: '12px' }}>
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      required
                      style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '8px' }}
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Your Email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      required
                      style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '8px' }}
                    />
                  </div>
                  <div>
                    <select
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      required
                      style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '8px' }}
                    >
                      <option value="">Select Subject</option>
                      <option value="Claim Issue">Claim Issue</option>
                      <option value="Payment Problem">Payment Problem</option>
                      <option value="Policy Question">Policy Question</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <select
                      value={contactForm.priority}
                      onChange={(e) => setContactForm({ ...contactForm, priority: e.target.value })}
                      style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '8px' }}
                    >
                      <option value="low">Low Priority</option>
                      <option value="normal">Normal Priority</option>
                      <option value="high">High Priority</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                  <div>
                    <textarea
                      placeholder="Describe your issue..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      required
                      rows="4"
                      style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '8px', resize: 'vertical' }}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={formSubmitted}
                    style={{
                      padding: '12px',
                      background: formSubmitted ? '#4caf50' : '#1a237e',
                      color: 'white',
                      border: 'none',
                      borderRadius: '30px',
                      cursor: 'pointer',
                      fontWeight: 'bold'
                    }}
                  >
                    {formSubmitted ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            // FAQ Filtered by Category
            <div>
              <h3 style={{ fontSize: '16px', marginBottom: '15px', color: '#1a237e', textTransform: 'capitalize' }}>
                {activeTab === 'claims' ? '💰 Claims' : activeTab === 'payments' ? '💸 Payments' : '📋 Policy'} FAQs
              </h3>
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map(faq => (
                  <div key={faq.id} style={{ marginBottom: '15px' }}>
                    <div style={{
                      background: '#f8f9fa',
                      borderRadius: '12px',
                      padding: '15px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                        <span style={{ fontSize: '18px' }}>❓</span>
                        <span style={{ fontWeight: 'bold', fontSize: '13px' }}>{faq.question}</span>
                      </div>
                      <p style={{ fontSize: '12px', color: '#666', marginLeft: '28px' }}>{faq.answer}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                  <div style={{ fontSize: '48px', marginBottom: '15px' }}>📭</div>
                  <p>No FAQs in this category yet</p>
                  <button
                    onClick={() => setActiveTab('contact')}
                    style={{
                      marginTop: '15px',
                      padding: '8px 20px',
                      background: '#1a237e',
                      color: 'white',
                      border: 'none',
                      borderRadius: '20px',
                      cursor: 'pointer'
                    }}
                  >
                    Contact Support
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: '12px 20px', borderTop: '1px solid #e0e0e0', textAlign: 'center', background: '#fafafa' }}>
          <p style={{ fontSize: '11px', color: '#666', marginBottom: '8px' }}>
            🎧 Support available 24/7 | Average response time: &lt; 2 hours
          </p>
          <button
            onClick={onClose}
            style={{
              padding: '8px 20px',
              background: '#f0f0f0',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            Close
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default HelpSupportModal;