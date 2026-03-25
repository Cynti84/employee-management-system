import React, { useState, useEffect } from "react";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import Notification from "./components/Notification";
import "./App.css";

const API_BASE = "http://localhost:8080/api/employees";

function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState(null);
  const [loading, setLoading] = useState(true);

  const notify = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const fetchEmployees = async () => {
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      notify("Failed to fetch employees. Is the backend running?", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleCreate = async (formData) => {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    if (!res.ok) {
      const err = await res.json();
      throw err;
    }
    await fetchEmployees();
    notify("Employee added successfully!");
    setShowForm(false);
  };

  const handleUpdate = async (formData) => {
    const res = await fetch(`${API_BASE}/${editingEmployee.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    if (!res.ok) {
      const err = await res.json();
      throw err;
    }
    await fetchEmployees();
    notify("Employee updated successfully!");
    setEditingEmployee(null);
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to remove this employee?"))
      return;
    const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEmployees((prev) => prev.filter((e) => e.id !== id));
      notify("Employee deleted.");
    } else {
      notify("Failed to delete employee.", "error");
    }
  };

  const openEdit = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const openAdd = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingEmployee(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="brand-icon">⬡</span>
            <div>
              <h1 className="brand-title">EMS</h1>
              <p className="brand-sub">Employee Management System</p>
            </div>
          </div>
          <button className="btn-add" onClick={openAdd}>
            <span>＋</span> Add Employee
          </button>
        </div>
      </header>

      <main className="app-main">
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
          />
        )}

        {showForm && (
          <div
            className="modal-overlay"
            onClick={(e) => e.target === e.currentTarget && closeForm()}
          >
            <div className="modal-box">
              <EmployeeForm
                initialData={editingEmployee}
                onSubmit={editingEmployee ? handleUpdate : handleCreate}
                onCancel={closeForm}
              />
            </div>
          </div>
        )}

        <EmployeeList
          employees={employees}
          loading={loading}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      </main>

      <footer className="app-footer">
        <p>© 2026 EMS · HR Internal Portal</p>
      </footer>
    </div>
  );
}

export default App;
