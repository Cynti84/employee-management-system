import React, { useState, useEffect } from "react";

const EMPTY = {
  firstName: "",
  lastName: "",
  email: "",
  department: "",
  salary: "",
};

export default function EmployeeForm({ initialData, onSubmit, onCancel }) {
  const isEdit = !!initialData;
  const [form, setForm] = useState(EMPTY);
  const [fieldErrors, setFieldErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        firstName: initialData.firstName || "",
        lastName: initialData.lastName || "",
        email: initialData.email || "",
        department: initialData.department || "",
        salary: initialData.salary || "",
      });
    } else {
      setForm(EMPTY);
    }
    setFieldErrors({});
    setApiError("");
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    setFieldErrors({});
    setLoading(true);

    const payload = { ...form, salary: parseFloat(form.salary) };

    try {
      await onSubmit(payload);
      if (!isEdit) setForm(EMPTY);
    } catch (err) {
      // err is the parsed JSON error body from the API
      if (err && typeof err === "object") {
        // Field-specific validation errors (map from backend keys)
        const known = [
          "firstName",
          "lastName",
          "email",
          "department",
          "salary",
        ];
        const fieldErrs = {};
        let hasFieldErr = false;
        known.forEach((k) => {
          if (err[k]) {
            fieldErrs[k] = err[k];
            hasFieldErr = true;
          }
        });
        if (hasFieldErr) {
          setFieldErrors(fieldErrs);
        } else if (err.message) {
          setApiError(err.message);
        } else {
          setApiError("Something went wrong. Please try again.");
        }
      } else {
        setApiError("Network error. Is the backend running?");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <h2 className="form-title">
          {isEdit ? (
            <>
              Edit <span>Employee</span>
            </>
          ) : (
            <>
              Add <span>Employee</span>
            </>
          )}
        </h2>
        <button className="btn-close" onClick={onCancel} title="Close">
          ×
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-body">
          {apiError && <div className="form-api-error">{apiError}</div>}

          <div className="form-row">
            <Field
              label="First Name"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              error={fieldErrors.firstName}
              placeholder="e.g. Jane"
            />
            <Field
              label="Last Name"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              error={fieldErrors.lastName}
              placeholder="e.g. Doe"
            />
          </div>

          <Field
            label="Email Address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={fieldErrors.email}
            placeholder="jane.doe@company.com"
          />

          <div className="form-row">
            <Field
              label="Department"
              name="department"
              value={form.department}
              onChange={handleChange}
              error={fieldErrors.department}
              placeholder="e.g. Engineering"
            />
            <Field
              label="Salary (KES)"
              name="salary"
              type="number"
              value={form.salary}
              onChange={handleChange}
              error={fieldErrors.salary}
              placeholder="e.g. 85000"
              min="1"
            />
          </div>
        </div>

        <div className="form-footer">
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? "Saving…" : isEdit ? "Update Employee" : "Add Employee"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  min,
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? "has-error" : ""}
        min={min}
        autoComplete="off"
      />
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}
