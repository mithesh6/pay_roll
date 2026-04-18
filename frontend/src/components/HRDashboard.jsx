import React, { useState, useEffect } from 'react';
import { UserPlus, Settings, Save } from 'lucide-react';
import API_BASE_URL from '../api/config';

const HRDashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '', email: '', employeeCode: '', password: '', department: '', role: 'EMPLOYEE', joiningDate: new Date().toISOString().split('T')[0]
  });

  const getAuthHeader = () => {
    const user = JSON.parse(localStorage.getItem('payroll_user'));
    return user?.token ? { 'Authorization': `Bearer ${user.token}` } : {};
  };

  const fetchEmployees = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/users`, {
        headers: { ...getAuthHeader() }
      });
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      console.error("Failed to fetch employees", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/api/users`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...getAuthHeader()
        },
        body: JSON.stringify(newUser)
      });
      if (res.ok) {
        setShowAddUser(false);
        fetchEmployees();
      }
    } catch (err) {
      console.error("Error adding user", err);
    }
  };

  return (
    <div className="container">
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 className="gradient-text">Human Resources</h1>
          <p className="text-muted">Manage workforce and salary configurations</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAddUser(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <UserPlus size={18} />
          Add Employee
        </button>
      </div>

      <div className="grid grid-cols-3">
        {/* Quick Stats */}
        <div className="card">
          <h3 className="text-muted">Total Employees</h3>
          <h2 style={{ fontSize: '2.5rem' }}>{employees.length}</h2>
        </div>
        <div className="card">
          <h3 className="text-muted">Active Cycles</h3>
          <h2 style={{ fontSize: '2.5rem' }}>1</h2>
        </div>
        <div className="card">
          <h3 className="text-muted">Departments</h3>
          <h2 style={{ fontSize: '2.5rem' }}>4</h2>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h2>Employee Roster</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp.id}>
                  <td>{emp.employeeCode}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                  <td><span className="badge" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>{emp.role}</span></td>
                  <td><span className="badge badge-success">Active</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddUser && (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px' }}>
            <h2>New Employee</h2>
            <form onSubmit={handleAddUser}>
              <input placeholder="Full Name" required value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} />
              <input placeholder="Email Address" type="email" required value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} />
              <div className="grid grid-cols-2">
                <input placeholder="Employee Code" required value={newUser.employeeCode} onChange={e => setNewUser({...newUser, employeeCode: e.target.value})} />
                <input placeholder="Department" required value={newUser.department} onChange={e => setNewUser({...newUser, department: e.target.value})} />
              </div>
              <input placeholder="Initial Password" type="password" required value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} />
              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Create User</button>
              <button type="button" className="btn-secondary" style={{ width: '100%', marginTop: '0.5rem' }} onClick={() => setShowAddUser(false)}>Cancel</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HRDashboard;
