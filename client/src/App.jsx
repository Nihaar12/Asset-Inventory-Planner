import React, { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [planData, setPlanData] = useState(null);
  const [budget, setBudget] = useState(1200000);
  const [loading, setLoading] = useState(true);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [logForm, setLogForm] = useState({ date: new Date().toISOString().split('T')[0], type: 'Routine', notes: '', newHealthScore: '' });

  const fetchPlan = async (currentBudget) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/plan?budget=${currentBudget}`);
      const data = await res.json();
      setPlanData(data);
    } catch (err) {
      console.error('Failed to fetch plan:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlan(budget);
  }, [budget]);

  const handleAddLog = async (e) => {
    e.preventDefault();
    if (!selectedAsset) return;

    try {
      const res = await fetch(`http://localhost:5000/api/assets/${selectedAsset.assetId}/logs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(logForm),
      });
      if (res.ok) {
        alert('Inspection log added & health score updated successfully!');
        setSelectedAsset(null);
        fetchPlan(budget); // Refresh data
      }
    } catch (err) {
      console.error('Failed to add log:', err);
    }
  };

  if (loading && !planData) {
    return <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif' }}>Loading Substation Asset Inventory & Risk Matrix...</div>;
  }

  const summary = planData?.summary || {};
  const assets = planData?.assets || [];

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', backgroundColor: '#f4f6f9', minHeight: '100vh', color: '#333', padding: '24px' }}>
      <header style={{ maxWidth: '1280px', margin: '0 auto 24px auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', padding: '20px 24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', color: '#1e293b' }}>⚡ Substation Asset Inventory & Capital Planner</h1>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '14px' }}>Risk-Based Asset Management (RBAM) & CapEx Optimization Engine</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ background: '#dbeafe', color: '#1e40af', padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' }}>
            Risk Reduction: {summary.riskReductionPercent}%
          </span>
        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* KPI & Budget Control Panel */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#64748b', textTransform: 'uppercase' }}>Total Monitored Assets</h3>
            <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#0f172a' }}>{summary.totalAssets}</p>
          </div>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#64748b', textTransform: 'uppercase' }}>CapEx Replacements</h3>
            <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#dc2626' }}>{summary.replaceCount}</p>
          </div>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#64748b', textTransform: 'uppercase' }}>OpEx Refurbishments</h3>
            <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#d97706' }}>{summary.refurbishCount}</p>
          </div>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#64748b', textTransform: 'uppercase' }}>Remaining Budget</h3>
            <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#16a34a' }}>${summary.remainingBudgetUSD?.toLocaleString()}</p>
          </div>
        </div>

        {/* Budget Slider Card */}
        <div style={{ background: '#fff', padding: '20px 24px', borderRadius: '12px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h3 style={{ margin: '0 0 4px 0', fontSize: '16px' }}>Annual CapEx Budget Allocation Slider</h3>
            <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>Adjust to simulate fiscal year spending limits and see which replacements get funded vs deferred.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <input 
              type="range" 
              min="200000" 
              max="3000000" 
              step="50000" 
              value={budget} 
              onChange={(e) => setBudget(Number(e.target.value))}
              style={{ width: '220px', cursor: 'pointer' }}
            />
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2563eb', minWidth: '110px' }}>
              ${budget.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Prioritized Asset Table */}
        <div style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #e2e8f0' }}>
            <h2 style={{ margin: 0, fontSize: '18px', color: '#1e293b' }}>Prioritized Replacement & Maintenance Action Plan</h2>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#f8fafc', color: '#475569', borderBottom: '1px solid #e2e8f0' }}>
                  <th style={{ padding: '12px 16px' }}>Rank</th>
                  <th style={{ padding: '12px 16px' }}>Asset ID & Name</th>
                  <th style={{ padding: '12px 16px' }}>Substation</th>
                  <th style={{ padding: '12px 16px' }}>Health Index</th>
                  <th style={{ padding: '12px 16px' }}>Priority Score</th>
                  <th style={{ padding: '12px 16px' }}>Recommended Action</th>
                  <th style={{ padding: '12px 16px' }}>Budget Status</th>
                  <th style={{ padding: '12px 16px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((asset) => {
                  const comp = asset.computed;
                  return (
                    <tr key={asset.assetId} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 'bold', color: '#64748b' }}>#{asset.rank}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ fontWeight: '600', color: '#0f172a' }}>{asset.assetId}</div>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>{asset.name}</div>
                      </td>
                      <td style={{ padding: '14px 16px', color: '#334155' }}>{asset.substation}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ 
                          padding: '4px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: '600',
                          backgroundColor: asset.healthScore < 40 ? '#fee2e2' : asset.healthScore < 65 ? '#fef3c7' : '#dcfce7',
                          color: asset.healthScore < 40 ? '#991b1b' : asset.healthScore < 65 ? '#92400e' : '#166534'
                        }}>
                          {asset.healthScore} / 100 ({comp.conditionStatus})
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', fontWeight: 'bold', color: comp.priorityScore > 60 ? '#dc2626' : '#2563eb' }}>
                        {comp.priorityScore}
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ 
                          fontWeight: '600', fontSize: '12px',
                          color: comp.recommendedAction === 'REPLACE' ? '#dc2626' : comp.recommendedAction === 'REFURBISH' ? '#d97706' : '#059669'
                        }}>
                          {comp.recommendedAction} (${comp.estimatedActionCostUSD?.toLocaleString()})
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ 
                          padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold',
                          backgroundColor: asset.budgetStatus === 'FUNDED' ? '#dcfce7' : asset.budgetStatus === 'DEFERRED' ? '#fee2e2' : '#f1f5f9',
                          color: asset.budgetStatus === 'FUNDED' ? '#166534' : asset.budgetStatus === 'DEFERRED' ? '#991b1b' : '#64748b'
                        }}>
                          {asset.budgetStatus}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <button 
                          onClick={() => setSelectedAsset(asset)}
                          style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}
                        >
                          Inspect & Logs
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal / Slide-over Drawer for Asset Inspection */}
        {selectedAsset && (
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'flex-end', zIndex: 1000 }}>
            <div style={{ background: '#fff', width: '100%', maxWidth: '550px', height: '100%', padding: '32px', boxSizing: 'border-box', overflowY: 'auto', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h2 style={{ margin: 0, fontSize: '20px' }}>{selectedAsset.assetId} Inspection</h2>
                  <button onClick={() => setSelectedAsset(null)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', fontWeight: 'bold' }}>✕</button>
                </div>

                <p style={{ margin: '0 0 16px 0', color: '#64748b', fontSize: '14px' }}><strong>{selectedAsset.name}</strong> • {selectedAsset.substation}</p>

                {/* Auto-generated Reasoning Box */}
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '16px', borderRadius: '8px', marginBottom: '20px' }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#475569', textTransform: 'uppercase' }}>Explainable Ranking Reasons</h4>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#1e293b' }}>
                    {selectedAsset.computed.reasons.map((reason, idx) => (
                      <li key={idx} style={{ marginBottom: '4px' }}>{reason}</li>
                    ))}
                  </ul>
                </div>

                {/* Maintenance Log History */}
                <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#1e293b' }}>Maintenance & Incident History</h4>
                <div style={{ maxHeight: '180px', overflowY: 'auto', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px', marginBottom: '20px', background: '#fff' }}>
                  {selectedAsset.maintenanceLogs?.length === 0 ? (
                    <p style={{ fontSize: '13px', color: '#64748b', margin: 0 }}>No maintenance logs recorded.</p>
                  ) : (
                    selectedAsset.maintenanceLogs?.map((log, i) => (
                      <div key={i} style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '8px', marginBottom: '8px', fontSize: '13px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b', fontSize: '12px' }}>
                          <span><strong>{log.type}</strong></span>
                          <span>{log.date}</span>
                        </div>
                        <div style={{ color: '#334155', marginTop: '2px' }}>{log.notes}</div>
                      </div>
                    ))
                  )}
                </div>

                {/* Add Inspection Log Form */}
                <form onSubmit={handleAddLog}>
                  <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#1e293b' }}>Add Field Inspection Log</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>Date</label>
                      <input 
                        type="date" 
                        value={logForm.date} 
                        onChange={(e) => setLogForm({ ...logForm, date: e.target.value })} 
                        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>Log Type</label>
                      <select 
                        value={logForm.type} 
                        onChange={(e) => setLogForm({ ...logForm, type: e.target.value })}
                        style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box', background: '#fff' }}
                      >
                        <option value="Routine">Routine Inspection</option>
                        <option value="Corrective">Corrective Maintenance</option>
                        <option value="Emergency">Emergency Alarm / Repair</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <label style={{ display: 'block', fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>New Health Score (0 - 100)</label>
                    <input 
                      type="number" 
                      min="0" 
                      max="100" 
                      placeholder={`Current: ${selectedAsset.healthScore}`}
                      value={logForm.newHealthScore} 
                      onChange={(e) => setLogForm({ ...logForm, newHealthScore: e.target.value })}
                      style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
                    />
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>Inspection Notes</label>
                    <textarea 
                      rows="3" 
                      placeholder="Enter findings, DGA test results, or defect notes..."
                      value={logForm.notes} 
                      onChange={(e) => setLogForm({ ...logForm, notes: e.target.value })}
                      style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box', resize: 'vertical' }}
                    />
                  </div>

                  <button 
                    type="submit" 
                    style={{ width: '100%', background: '#16a34a', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }}
                  >
                    Save Log & Recalculate Risk Score
                  </button>
                </form>
              </div>

              <div style={{ textAlign: 'center', marginTop: '20px' }}>
                <button 
                  onClick={() => setSelectedAsset(null)} 
                  style={{ background: '#e2e8f0', color: '#334155', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}
                >
                  Close Drawer
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}