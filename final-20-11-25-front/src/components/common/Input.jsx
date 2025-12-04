import React from "react";

export const Input = ({ label, type = "text", value, onChange, placeholder }) => {
  return (
    <div className="flex flex-col mb-3">
      <label className="mb-1 text-sm font-semibold">{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="border p-2 rounded-md bg-white"
      />
    </div>
  );
};
