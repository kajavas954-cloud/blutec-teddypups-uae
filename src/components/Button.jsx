import React from "react";
import "../styles/button.css";

export default function Button({ children, onClick, variant = "primary", className = "" }) {
  return (
    <button className={`btn btn-${variant} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}
