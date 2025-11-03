import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import InputField from "../components/InputField.jsx";

const CORRECT_OTP = "123456";

export default function Otp() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp === CORRECT_OTP) {
      localStorage.setItem("isAuthenticated", "true");
      navigate("/list", { replace: true });
    } else {
      alert("Invalid OTP. Try 123456");
    }
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <Header title="Verify OTP" back />
      <main className="flex-1">
        <div className="mx-auto max-w-md px-4 py-8">
          <h2 className="text-2xl font-semibold mb-6">Enter OTP</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <InputField
              label="6-digit OTP"
              type="tel"
              inputMode="numeric"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="123456"
              maxLength={6}
              name="otp"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-brand text-white py-2.5 font-medium hover:bg-brand-dark transition"
            >
              Verify
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
