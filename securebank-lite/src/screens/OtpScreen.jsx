import axios from "axios";
import React, { useState } from "react";
import { verifyOtp } from "../services/api";

const OtpScreen = ({ state, dispatch }) => {
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const value = e.target.value;

    if (!/^\d*$/.test(value)) return;

    dispatch({ type: "SET_OTP", payload: value });
  };

  const handleVerify = async () => {
    if (state.otp.length !== 4) {
      dispatch({ type: "SET_ERROR", payload: "Invalid otp" });
      return;
    }

    try {
      setLoading(true);

      await verifyOtp(state.otp);

      dispatch({ type: "LOGIN_SUCCESS" });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Enter Otp</h2>
      <p>OTP sent to: {state.phone}</p>
      <input
        type="text"
        placeholder="Enter Otp here"
        value={state.otp}
        onChange={handleChange}
      />
      <button onClick={handleVerify} disabled={state.otp.length !== 4 || loading}>
        {loading ? "Verifying..." : "Verify"}
      </button>

      <button
        onClick={() => dispatch({ type: "GO_BACK" })}
        style={{ marginLeft: "10px" }}
      >
        Back
      </button>

      {state.error && <p style={{ color: "red" }}>{state.error}</p>}
    </div>
  );
};

export default OtpScreen;
