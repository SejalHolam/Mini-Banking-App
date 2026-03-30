import React, { useState } from "react";
import { sendOtp } from "../services/api";

const LoginScreen = ({ state, dispatch }) => {
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const value = e.target.value;

    if (!/^\d*$/.test(value)) return;

    if (value.length > 10) {
      dispatch({ type: "SET_ERROR", payload: "Please enter valid 10 digit" });
      return;
    }

    // // Remove non-digits
    // value = value.replace(/\D/g, "");

    // // Limit to 10 digits
    // value = value.slice(0, 10);

    // //Better Approach
    // value = value.replace(/\D/g, "").slice(0, 10);

    dispatch({ type: "SET_PHONE", payload: value });
  };

  const handleSendOtp = async () => {
    if (state.phone.length !== 10) {
      dispatch({ type: "SET_ERROR", payload: "Please enter valid 10 digit" });
      return;
    }

    try {
      setLoading(true);

      await sendOtp(state.phone);

      dispatch({ type: "NEXT_STEP" });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Enter phone number here"
        value={state.phone}
        onChange={handleChange}
      />
      <button onClick={handleSendOtp} disabled={state.phone.length !== 10 || loading}>
       {loading ? "Sending..." : "Send OTP"}
      </button>

      {state.error && <p style={{ color: "red" }}>{state.error}</p>}
    </div>
  );
};

export default LoginScreen;
