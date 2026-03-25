import React from "react";

export default function Notification({ message, type }) {
  const icon = type === "success" ? "✓" : "✕";
  return (
    <div className={`notification ${type}`}>
      <span>{icon}</span>
      {message}
    </div>
  );
}
