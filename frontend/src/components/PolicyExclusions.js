import React from 'react';

const PolicyExclusions = ({ policyType, userLocation }) => {
  
  // STANDARD INSURANCE EXCLUSIONS (Required by insurance regulators)
  const standardExclusions = {
    alwaysExcluded: [
      {
        name: "WAR & MILITARY ACTIONS",
        description: "Losses arising from war, invasion, act of foreign enemy, civil war, rebellion, revolution, insurrection, or military coup",
        coverage: "₹0 - Completely Excluded",
        icon: "⚔️"
      },
      {
        name: "NUCLEAR RISKS",
        description: "Damage from nuclear radiation, radioactive contamination, or nuclear fission",
        coverage: "₹0 - Completely Excluded",
        icon: "☢️"
      },
      {
        name: "WILLFUL MISCONDUCT",
        description: "Losses due to intentional criminal acts or willful negligence",
        coverage: "₹0 - Completely Excluded",
        icon: "🚫"
      }
    ],
    
    conditionalExclusions: [
      {
        name: "PANDEMIC/EPIDEMIC",
        description: "Loss of income due to declared pandemic/epidemic",
        coverage: "Optional Add-on (+25% premium)",
        icon: "🦠",
        canAdd: true,
        addOnCost: 0.25 // 25% loading
      },
      {
        name: "TERRORISM",
        description: "Losses from terrorist activities, including biological/chemical attacks",
        coverage: "Limited Coverage - ₹5 Lakhs max (Optional enhanced coverage available)",
        icon: "💣",
        canAdd: true,
        addOnCost: 0.15 // 15% loading
      },
      {
        name: "CYBER ATTACKS",
        description: "Loss of digital income due to cyber terrorism or system breaches",
        coverage: "Partial coverage - ₹2 Lakhs max",
        icon: "💻",
        canAdd: true,
        addOnCost: 0.10
      }
    ]
  };

  return (
    <div className="policy-exclusions">
      <h3>📜 Policy Exclusions & Limitations</h3>
      <p className="legal-note">
        <strong>Important:</strong> As per IRDAI regulations, the following are STANDARD EXCLUSIONS 
        in all gig worker insurance policies
      </p>
      
      {/* Always Excluded Section */}
      <div className="exclusion-section">
        <h4 style={{color: '#d32f2f'}}>❌ NEVER COVERED (Statutory Exclusions)</h4>
        {standardExclusions.alwaysExcluded.map((exclusion, idx) => (
          <div key={idx} className="exclusion-card" style={{
            border: '1px solid #ffcdd2',
            borderRadius: '8px',
            padding: '12px',
            margin: '10px 0',
            backgroundColor: '#ffebee'
          }}>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
              <span style={{fontSize: '24px'}}>{exclusion.icon}</span>
              <div>
                <strong style={{color: '#c62828'}}>{exclusion.name}</strong>
                <p style={{margin: '5px 0', fontSize: '14px'}}>{exclusion.description}</p>
                <span style={{color: '#d32f2f', fontWeight: 'bold'}}>{exclusion.coverage}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Conditional Exclusions with Add-ons */}
      <div className="addon-section">
        <h4>➕ OPTIONAL COVERAGES (Additional Premium)</h4>
        {standardExclusions.conditionalExclusions.map((exclusion, idx) => (
          <div key={idx} className="addon-card" style={{
            border: '1px solid #c8e6c9',
            borderRadius: '8px',
            padding: '12px',
            margin: '10px 0',
            backgroundColor: '#e8f5e9'
          }}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                <span style={{fontSize: '24px'}}>{exclusion.icon}</span>
                <div>
                  <strong>{exclusion.name}</strong>
                  <p style={{margin: '5px 0', fontSize: '14px'}}>{exclusion.description}</p>
                  <span>{exclusion.coverage}</span>
                </div>
              </div>
              <button 
                className="addon-button"
                onClick={() => alert(`Add ${exclusion.name} coverage? Premium will increase by ${exclusion.addOnCost * 100}%`)}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#2e7d32',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Add Coverage (+{exclusion.addOnCost * 100}%)
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Terrorism Specific Warning */}
      <div className="terrorism-warning" style={{
        backgroundColor: '#fff3e0',
        borderLeft: '4px solid #ff9800',
        padding: '15px',
        margin: '20px 0',
        borderRadius: '4px'
      }}>
        <h4 style={{color: '#e65100'}}>⚠️ TERRORISM COVERAGE - IMPORTANT NOTICE</h4>
        <p>
          <strong>Standard policies EXCLUDE terrorism by default.</strong> You must explicitly opt-in 
          for terrorism coverage. Without this add-on, losses from terrorist attacks are NOT covered.
        </p>
        <p><strong>Current Status:</strong> {policyType?.hasTerrorismCoverage ? '✅ Terrorism Coverage ACTIVE' : '❌ Terrorism Coverage NOT SELECTED'}</p>
        {!policyType?.hasTerrorismCoverage && (
          <button onClick={() => alert('Add Terrorism Coverage? Premium +15%')}>
            🛡️ Add Terrorism Protection (₹75/week)
          </button>
        )}
      </div>
    </div>
  );
};

export default PolicyExclusions;