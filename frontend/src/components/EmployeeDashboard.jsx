import React, { useState, useEffect } from 'react';
import { Download, FileText, IndianRupee, PieChart as PieChartIcon } from 'lucide-react';
import API_BASE_URL from '../api/config';

const EmployeeDashboard = () => {
  const getLoggedInUser = () => JSON.parse(localStorage.getItem('payroll_user'));
  const user = getLoggedInUser();
  const employeeId = user?.id;
  const [payrolls, setPayrolls] = useState([]);

  const getAuthHeader = () => {
    return user?.token ? { 'Authorization': `Bearer ${user.token}` } : {};
  };
  const [selectedPayroll, setSelectedPayroll] = useState(null);
  const [breakup, setBreakup] = useState([]);

  const fetchPayrolls = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/employee-payrolls/employee/${employeeId}`, {
        headers: { ...getAuthHeader() }
      });
      const data = await res.json();
      setPayrolls(data);
    } catch (err) {
      console.error("Failed to fetch payrolls", err);
    }
  };

  useEffect(() => {
    fetchPayrolls();
  }, []);

  const fetchBreakup = async (payrollId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/employee-payrolls/${payrollId}/breakup`, {
        headers: { ...getAuthHeader() }
      });
      const data = await res.json();
      setBreakup(data);
    } catch (err) {
      console.error("Failed to fetch breakup", err);
    }
  };

  const handleSelectPayroll = (p) => {
    setSelectedPayroll(p);
    fetchBreakup(p.id);
  };

  return (
    <div className="container">
      <div className="dashboard-header" style={{ marginBottom: '2rem' }}>
        <h1 className="gradient-text">Member Services</h1>
        <p className="text-muted">Access your financial records and payslips</p>
      </div>

      <div className="grid grid-cols-2">
        <div className="card">
          <h2>Earnings Overview</h2>
          <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {payrolls.slice(0, 3).map(p => (
              <div key={p.id} className="card" style={{ background: 'var(--glass)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem' }}>
                <div>
                  <p className="text-muted" style={{ fontSize: '0.8rem' }}>{p.payrollMonth} {p.payrollYear}</p>
                  <p style={{ fontWeight: 700 }}>₹{p.netSalary.toLocaleString()}</p>
                </div>
                <button className="btn-secondary" style={{ padding: '0.5rem' }} onClick={() => handleSelectPayroll(p)}>
                  <Download size={16} />
                </button>
              </div>
            ))}
            {payrolls.length === 0 && <p className="text-muted">No payroll records found yet.</p>}
          </div>
        </div>

        <div className="card">
          <h2>Quick Actions</h2>
          <div className="grid grid-cols-2" style={{ marginTop: '1.5rem' }}>
            <div className="card" style={{ background: 'rgba(99, 102, 241, 0.1)', textAlign: 'center', cursor: 'pointer' }}>
              <FileText color="var(--primary)" size={32} style={{ margin: '0 auto 1rem' }} />
              <p style={{ fontWeight: 600 }}>Download Form 16</p>
            </div>
            <div className="card" style={{ background: 'rgba(236, 72, 153, 0.1)', textAlign: 'center', cursor: 'pointer' }}>
              <IndianRupee color="var(--secondary)" size={32} style={{ margin: '0 auto 1rem' }} />
              <p style={{ fontWeight: 600 }}>Tax Declaration</p>
            </div>
          </div>
        </div>
      </div>

      {selectedPayroll && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="card" style={{ width: '100%', maxWidth: '700px', padding: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h1 className="gradient-text" style={{ fontSize: '2rem' }}>Payslip</h1>
                <p className="text-muted">For {selectedPayroll.payrollMonth} {selectedPayroll.payrollYear}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: 800 }}>MITHESH CORP PVT LTD</p>
                <p className="text-muted">Employee: {selectedPayroll.employeeName}</p>
              </div>
            </div>

            <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div>
                <h3 style={{ borderBottom: '1px solid var(--surface-border)', paddingBottom: '0.5rem' }}>Earnings</h3>
                {breakup.filter(b => b.componentType === 'EARNING').map(b => (
                  <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
                    <span>{b.componentName}</span>
                    <span style={{ fontWeight: 600 }}>₹{b.amount.toLocaleString()}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderTop: '2px solid var(--surface-border)', fontWeight: 800 }}>
                  <span>Gross Earnings</span>
                  <span>₹{selectedPayroll.grossEarnings.toLocaleString()}</span>
                </div>
              </div>

              <div>
                <h3 style={{ borderBottom: '1px solid var(--surface-border)', paddingBottom: '0.5rem' }}>Deductions</h3>
                {breakup.filter(b => b.componentType === 'DEDUCTION').map(b => (
                  <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
                    <span>{b.componentName}</span>
                    <span style={{ fontWeight: 600, color: 'var(--danger)' }}>₹{b.amount.toLocaleString()}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderTop: '2px solid var(--surface-border)', fontWeight: 800 }}>
                  <span>Total Deductions</span>
                  <span>₹{selectedPayroll.totalDeductions.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="card" style={{ marginTop: '1rem', background: 'var(--primary)', color: 'white', display: 'flex', justifyContent: 'space-between', padding: '1.5rem' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 800 }}>Net Payout</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 900 }}>₹{selectedPayroll.netSalary.toLocaleString()}</span>
            </div>

            <button className="btn-secondary" style={{ width: '100%', marginTop: '1.5rem' }} onClick={() => setSelectedPayroll(null)}>Close Statement</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeDashboard;
