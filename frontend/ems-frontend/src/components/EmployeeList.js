import React from "react";

export default function EmployeeList({ employees, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="loading-wrap">
        <div className="spinner"></div>
        <p>Loading employees…</p>
      </div>
    );
  }

  const fmt = (n) =>
    new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <>
      <div className="stats-bar">
        <p className="stats-info">
          Showing <span>{employees.length}</span> employee
          {employees.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="table-wrap">
        {employees.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👤</div>
            <h3>No employees yet</h3>
            <p>Click "Add Employee" to get started.</p>
          </div>
        ) : (
          <table className="emp-table">
            <thead>
              <tr>
                <th>#ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>
                    <span className="col-id">#{emp.id}</span>
                  </td>
                  <td>
                    <span className="col-name">
                      {emp.firstName} {emp.lastName}
                    </span>
                  </td>
                  <td
                    style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}
                  >
                    {emp.email}
                  </td>
                  <td>
                    <span className="col-dept">{emp.department}</span>
                  </td>
                  <td>
                    <span className="col-salary">{fmt(emp.salary)}</span>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="btn-edit" onClick={() => onEdit(emp)}>
                        Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => onDelete(emp.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
