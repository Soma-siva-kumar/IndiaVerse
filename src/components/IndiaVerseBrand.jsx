import React from "react";

const IndiaVerseBrand = ({ className = "" }) => {
  return (
    <span className={`inline-flex font-bold ${className}`}>
      <span style={{ color: "var(--india-blue)" }}>India</span>
      <span style={{ color: "var(--india-saffron)" }}>V</span>
      <span style={{ color: "var(--india-green)" }}>erse</span>
    </span>
  );
};

export default IndiaVerseBrand;
