import { useNavigate, Link } from 'react-router-dom';
import API_BASE_URL from '../api/config';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    employeeCode: '',
    password: '',
    department: '',
    role: 'EMPLOYEE'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_BASE_URL}/api/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        navigate('/login');
      } else {
        const data = await res.json();
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Connection failed. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="card" style={{ width: '100%', maxWidth: '450px', padding: '2rem' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary)' }}>Create Account</h1>
        <form onSubmit={handleSubmit}>
          <input 
            placeholder="Full Name" 
            required 
            value={formData.name} 
            onChange={e => setFormData({...formData, name: e.target.value})} 
          />
          <input 
            placeholder="Email Address" 
            type="email" 
            required 
            value={formData.email} 
            onChange={e => setFormData({...formData, email: e.target.value})} 
          />
          <div className="grid grid-cols-2">
            <input 
              placeholder="Employee Code" 
              required 
              value={formData.employeeCode} 
              onChange={e => setFormData({...formData, employeeCode: e.target.value})} 
            />
            <input 
              placeholder="Department" 
              required 
              value={formData.department} 
              onChange={e => setFormData({...formData, department: e.target.value})} 
            />
          </div>
          <input 
            placeholder="Password" 
            type="password" 
            required 
            value={formData.password} 
            onChange={e => setFormData({...formData, password: e.target.value})} 
          />
          
          <label className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '0.5rem', display: 'block' }}>Select Role</label>
          <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
            <option value="EMPLOYEE">Employee</option>
            <option value="HR_MANAGER">HR Manager</option>
            <option value="FINANCE">Finance Team</option>
            <option value="ADMIN">Administrator</option>
          </select>

          {error && <p className="badge badge-danger" style={{ width: '100%', textAlign: 'center', marginBottom: '1rem' }}>{error}</p>}
          
          <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Registering...' : 'Sign Up'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
