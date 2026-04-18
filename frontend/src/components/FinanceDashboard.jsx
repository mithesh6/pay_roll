import React, { useState, useEffect } from 'react';
import { Play, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import API_BASE_URL from '../api/config';

const FinanceDashboard = () => {
  const [cycles, setCycles] = useState([]);
  const [loading, setLoading] = useState(false);

  const getAuthHeader = () => {
    const user = JSON.parse(localStorage.getItem('payroll_user'));
    return user?.token ? { 'Authorization': `Bearer ${user.token}` } : {};
  };

  const fetchCycles = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/payroll-cycles`, {
        headers: { ...getAuthHeader() }
      });
      const data = await res.json();
      setCycles(data);
    } catch (err) {
      console.error("Failed to fetch cycles", err);
    }
  };

  useEffect(() => {
    fetchCycles();
  }, []);

  const createNewCycle = async () => {
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const now = new Date();
    const cycleData = {
      month: monthNames[now.getMonth()],
      year: now.getFullYear()
    };

    try {
      const res = await fetch(`${API_BASE_URL}/api/payroll-cycles`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...getAuthHeader()
        },
        body: JSON.stringify(cycleData)
      });
      if (res.ok) fetchCycles();
    } catch (err) {
      console.error("Error creating cycle", err);
    }
  };

  const processCycle = async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/payroll-cycles/${id}/process`, {
        method: 'PUT',
        headers: { ...getAuthHeader() }
      });
      if (res.ok) fetchCycles();
    } catch (err) {
      console.error("Error processing cycle", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="dashboard-header" style={{ marginBottom: '2rem' }}>
        <h1 className="gradient-text">Finance Operations</h1>
        <p className="text-muted">Process and track monthly payroll cycles</p>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Payroll Cycles</h2>
          <button className="btn-primary" onClick={createNewCycle}>Create New Cycle</button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Period</th>
                <th>Status</th>
                <th>Processed At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cycles.map(cycle => (
                <tr key={cycle.id}>
                  <td>{cycle.month} {cycle.year}</td>
                  <td>
                    <span className={`badge ${cycle.status === 'COMPLETED' ? 'badge-success' : cycle.status === 'PROCESSING' ? 'badge-warning' : 'badge-danger'}`}>
                      {cycle.status}
                    </span>
                  </td>
                  <td>{cycle.processedAt ? new Date(cycle.processedAt).toLocaleString() : '-'}</td>
                  <td>
                    {cycle.status === 'DRAFT' && (
                      <button className="btn-primary" onClick={() => processCycle(cycle.id)} disabled={loading} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        {loading ? <RefreshCw className="spin" size={14} /> : <Play size={14} />}
                        Run Payroll
                      </button>
                    )}
                    {cycle.status === 'COMPLETED' && (
                      <span className="text-muted" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <CheckCircle size={14} color="var(--success)" /> Verified
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
};

export default FinanceDashboard;
