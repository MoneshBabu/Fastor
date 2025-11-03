import React from "react";

export default function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  inputMode,
  maxLength,
  name,
}) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm text-gray-600">{label}</label>}
      <input
        className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition bg-white"
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        inputMode={inputMode}
        maxLength={maxLength}
        name={name}
      />
    </div>
  );
}
