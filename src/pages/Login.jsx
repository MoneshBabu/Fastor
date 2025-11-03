import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import InputField from "../components/InputField.jsx";

export default function Login() {
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const digitsOnly = mobile.replace(/\D/g, "");
    if (digitsOnly.length !== 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    localStorage.setItem("mobile", digitsOnly);
    navigate("/otp");
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <Header title="Login" />
      <main className="flex-1">
        <div className="mx-auto max-w-md px-4 py-8">
          <h2 className="text-2xl font-semibold mb-6">Welcome back</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-[90px_1fr] gap-3">
              <InputField
                label="Country"
                value="+91"
                onChange={() => {}}
                placeholder="+91"
                name="country"
              />
              <InputField
                label="Mobile number"
                type="tel"
                inputMode="numeric"
                maxLength={14}
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value);
                  setError("");
                }}
                placeholder="9876543210"
                name="mobile"
              />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-lg bg-brand text-white py-2.5 font-medium hover:bg-brand-dark transition"
            >
              Continue
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
