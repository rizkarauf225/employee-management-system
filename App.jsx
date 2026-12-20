
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem('employees');

    if (savedEmployees) {
      return JSON.parse(savedEmployees);
    }

    return [
    {
      id: 'EMP001',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      department: 'HR',
      position: 'HR Manager',
      status: 'Active'
    },

    
    {
      id: 'EMP002',
      name: 'Michael Brown',
      email: 'michael@example.com',
      department: 'IT',
      position: 'Developer',
      status: 'Active'
    },
    {
      id: 'EMP003',
      name: 'Emily Davis',
      email: 'emily@example.com',
      department: 'Finance',
      position: 'Accountant',
      status: 'On Leave'
    },
    {
      id: 'EMP004',
      name: 'Daniel Wilson',
      email: 'daniel@example.com',
      department: 'Marketing',
      position: 'Designer',
      status: 'Active'
    }
    ];
});
useEffect(() => {
  localStorage.setItem('employees', JSON.stringify(employees));
}, [employees]);


  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'IT',
    position: '',
    status: 'Active'
  });

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDepartment =
      departmentFilter === 'All' ||
      employee.department === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  }

  
function handleEdit(employee) {
  setEditingId(employee.id);

  setFormData({
    name: employee.name,
    email: employee.email,
    department: employee.department,
    position: employee.position,
    status: employee.status
  });

  setShowModal(true);
}

function handleDelete(id) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this employee?"
  );

  if (confirmDelete) {
    setEmployees(employees.filter(emp => emp.id !== id));
  }
}

function handleSubmit(event) {
  event.preventDefault();

  if (editingId) {
    setEmployees(employees.map(emp =>
      emp.id === editingId
        ? { ...emp, ...formData }
        : emp
    ));
  } else {
    const newEmployee = {
      id: 'EMP' + String(Date.now()).slice(-5),
      ...formData
    };

    setEmployees([...employees, newEmployee]);
  }

  setFormData({
    name: '',
    email: '',
    department: 'IT',
    position: '',
    status: 'Active'
  });

  setEditingId(null);
  setShowModal(false);
}

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>EmpManage</h2>
        <nav>
          <a href="#dashboard" className="active">Dashboard</a>
          <a href="#employees">Employees</a>
          <a href="#departments">Departments</a>
          <a href="#reports">Reports</a>
        </nav>
      </aside>

      <main className="main-content">

        <header className="topbar" id="dashboard">
          <h1>Employee Dashboard</h1>
          <p>Welcome to your management workspace.</p>
        </header>

        <section className="stats-container">
          <div className="stat-card">
            <h3>Total Employees</h3>
            <h2>{employees.length}</h2>
            <p>Company workforce</p>
          </div>

          <div className="stat-card">
            <h3>Departments</h3>
            <h2>{new Set(employees.map(emp => emp.department)).size}</h2>
            <p>Active departments represented</p>
          </div>

          <div className="stat-card">
            <h3>Active Employees</h3>
            <h2>{employees.filter(emp => emp.status === 'Active').length}</h2>
            <p>Currently active</p>
          </div>

          <div className="stat-card">
            <h3>On Leave</h3>
            <h2>{employees.filter(emp => emp.status === 'On Leave').length}</h2>
            <p>Currently on leave</p>
          </div>
        </section>

        <section className="employee-section" id="employees">

          <div className="employee-header">
            <div>
              <h2>Employee Records</h2>
              <p>Manage your organization's employees.</p>
            </div>
            <input
  type="text"
  placeholder="Search by name or email..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="search-input"
/>
<select
  className="department-filter"
  value={departmentFilter}
  onChange={(e) => setDepartmentFilter(e.target.value)}
>
  <option value="All">All Departments</option>
  <option value="IT">IT</option>
  <option value="HR">HR</option>
  <option value="Finance">Finance</option>
  <option value="Marketing">Marketing</option>
</select>

            <button
              className="add-btn"
              onClick={() => setShowModal(true)}
            >
              + Add Employee
            </button>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Employee ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Position</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map(employee => (
                  <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>{employee.name}</td>
                    <td>{employee.email}</td>
                    <td>{employee.department}</td>
                    <td>{employee.position}</td>
                    <td>
                      <span className={`status ${
                        employee.status === 'Active'
                          ? 'active-status'
                          : 'leave-status'
                      }`}>
                        {employee.status}
                      </span>
                    </td>
                    <td>
  <div className="action-buttons">
    <button
      className="edit-btn"
      onClick={() => handleEdit(employee)}
    >
      Edit
    </button>

    <button
      className="delete-btn"
      onClick={() => handleDelete(employee.id)}
    >
      Delete
    </button>
  </div>
</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </section>


        {/* DEPARTMENTS SECTION */}
        <section className="employee-section" id="departments">
          <div className="employee-header">
            <div>
              <h2>Departments</h2>
              <p>Overview of company departments.</p>
            </div>
          </div>

          <div className="stats-container">
            {['IT', 'HR', 'Finance', 'Marketing', 'Operations'].map(department => (
              <div className="stat-card" key={department}>
                <h3>{department}</h3>
                <h2>
                  {employees.filter(emp => emp.department === department).length}
                </h2>
                <p>Employees</p>
              </div>
            ))}
          </div>
        </section>

        {/* REPORTS SECTION */}
        <section className="employee-section" id="reports">
          <h2>Employee Reports</h2>
          <p>Department-wise employee statistics.</p>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Total Employees</th>
                  <th>Active</th>
                  <th>On Leave</th>
                </tr>
              </thead>

              <tbody>
                {['IT', 'HR', 'Finance', 'Marketing', 'Operations'].map(department => {
                  const deptEmployees = employees.filter(
                    emp => emp.department === department
                  );

                  return (
                    <tr key={department}>
                      <td>{department}</td>
                      <td>{deptEmployees.length}</td>
                      <td>{deptEmployees.filter(emp => emp.status === 'Active').length}</td>
                      <td>{deptEmployees.filter(emp => emp.status === 'On Leave').length}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        

        {showModal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h2>Add New Employee</h2>
                <button
                  type="button"
                  className="close-btn"
                  onClick={() => setShowModal(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>

                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter employee name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <label>Department</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="IT">IT</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Operations">Operations</option>
                </select>

                <label>Position</label>
                <input
                  type="text"
                  name="position"
                  placeholder="Enter job position"
                  value={formData.position}
                  onChange={handleChange}
                  required
                />

                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                </select>

                <button type="submit" className="add-btn">
                  Save Employee
                </button>

              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
