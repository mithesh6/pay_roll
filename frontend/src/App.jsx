import { useState, createContext, useContext, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Layout, LogOut, Users, FileText, CreditCard, PieChart, Menu, X, BarChart, TrendingUp, DollarSign } from 'lucide-react';
import HRDashboard from './components/HRDashboard';
import FinanceDashboard from './components/FinanceDashboard';
import EmployeeDashboard from './components/EmployeeDashboard';
import Signup from './components/Signup';
import API_BASE_URL from './api/config';
import './App.css';

// Context for Auth
const AuthContext = createContext(null);

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);

  if (!user) return null;

  const NavItem = ({ to, icon: Icon, label }) => (
    <Link to={to} className="nav-link" onClick={() => setIsOpen(false)}>
      <Icon size={18} />
      <span>{label}</span>
    </Link>
  );

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <PieChart className="brand-icon" />
          <span className="brand-name">PayRoll<span className="text-primary">&Tax</span></span>
        </div>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {user.role === 'HR_MANAGER' && <NavItem to="/hr" icon={Users} label="HR Portal" />}
          {user.role === 'FINANCE' && <NavItem to="/finance" icon={CreditCard} label="Finance" />}
          {user.role === 'EMPLOYEE' && <NavItem to="/employee" icon={FileText} label="My Payslips" />}
          {user.role === 'ADMIN' && <NavItem to="/admin" icon={BarChart} label="System Analytics" />}
          
          <button onClick={logout} className="logout-btn">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>

        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

const Login = () => {
  const { login } = useContext(AuthContext);
  const [credentials, setCredentials] = useState({ employeeCode: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      if (res.ok) {
        const userData = await res.json();
        login(userData);
      } else {
        setError('Invalid Employee ID or Password');
      }
    } catch (err) {
      setError('Connection failed. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card card" style={{ maxWidth: '400px' }}>
        <h1 className="gradient-text" style={{ fontSize: '2.5rem' }}>Core Payroll</h1>
        <p className="text-muted" style={{ marginBottom: '2rem' }}>Corporate Payroll & Tax Deduction System</p>
        
        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <label className="text-muted" style={{ fontWeight: 600, fontSize: '0.8rem' }}>EMPLOYEE ID</label>
          <input 
            placeholder="e.g. EMP001" 
            required 
            value={credentials.employeeCode} 
            onChange={e => setCredentials({...credentials, employeeCode: e.target.value})} 
          />
          
          <label className="text-muted" style={{ fontWeight: 600, fontSize: '0.8rem' }}>PASSWORD</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            required 
            value={credentials.password} 
            onChange={e => setCredentials({...credentials, password: e.target.value})} 
          />
          
          {error && <p className="badge" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', width: '100%', textAlign: 'center', marginBottom: '1rem', padding: '0.5rem' }}>{error}</p>}
          
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={loading}>
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
        
        <p style={{ marginTop: '1.5rem', fontSize: '0.9rem' }}>
          New user? <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: 600 }}>Create Account</Link>
        </p>

        <div style={{ marginTop: '1rem', borderTop: '1px solid var(--surface-border)', paddingTop: '1rem' }}>
          <p className="text-muted" style={{ fontSize: '0.75rem' }}>Admin: ADM001 / password123</p>
          <p className="text-muted" style={{ fontSize: '0.75rem' }}>Employee: EMP001 / password123</p>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => (
  <div className="container">
    <div className="dashboard-header" style={{ marginBottom: '2rem' }}>
        <h1 className="gradient-text">System Oversight</h1>
        <p className="text-muted">High-level insights and compliance monitoring</p>
    </div>
    <div className="grid grid-cols-3">
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '1rem', borderRadius: '1rem' }}>
                <DollarSign color="var(--primary)" />
            </div>
            <div>
                <p className="text-muted">Net Disbursed</p>
                <h2 style={{ margin: 0 }}>₹4.2M</h2>
            </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(5, 150, 105, 0.1)', padding: '1rem', borderRadius: '1rem' }}>
                <BarChart color="var(--success)" />
            </div>
            <div>
                <p className="text-muted">Compliance Rate</p>
                <h2 style={{ margin: 0 }}>100%</h2>
            </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(217, 119, 6, 0.1)', padding: '1rem', borderRadius: '1rem' }}>
                <TrendingUp color="var(--warning)" />
            </div>
            <div>
                <p className="text-muted">Total TDS</p>
                <h2 style={{ margin: 0 }}>₹840K</h2>
            </div>
        </div>
    </div>
    <div className="card" style={{ marginTop: '2rem' }}>
        <h2>System Activity Log</h2>
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Event</th>
                        <th>User</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Today</td>
                        <td>Payroll Cycle Generated</td>
                        <td>FIN001</td>
                        <td><span className="badge badge-success">Success</span></td>
                    </tr>
                    <tr>
                        <td>Yesterday</td>
                        <td>New Structure Defined</td>
                        <td>HR001</td>
                        <td><span className="badge badge-success">Success</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  </div>
);

function App() {
  const [user, setUser] = useState(null);
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('payroll_user', JSON.stringify(userData));
  };
  
  const logout = () => {
    setUser(null);
    localStorage.removeItem('payroll_user');
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('payroll_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <Router>
        <div className="app">
          <Navbar />
          <Routes>
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
            <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />
            <Route path="/hr" element={user?.role === 'HR_MANAGER' ? <HRDashboard /> : <Navigate to="/login" />} />
            <Route path="/finance" element={user?.role === 'FINANCE' ? <FinanceDashboard /> : <Navigate to="/login" />} />
            <Route path="/employee" element={user?.role === 'EMPLOYEE' ? <EmployeeDashboard /> : <Navigate to="/login" />} />
            <Route path="/admin" element={user?.role === 'ADMIN' ? <AdminDashboard /> : <Navigate to="/login" />} />
            <Route path="/" element={user ? <Navigate to={`/${user.role === 'HR_MANAGER' ? 'hr' : user.role === 'FINANCE' ? 'finance' : user.role === 'EMPLOYEE' ? 'employee' : 'admin'}`} /> : <Navigate to="/login" />} />
          </Routes>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
