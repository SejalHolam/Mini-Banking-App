import React from "react";

const OtpScreen = ({ state, dispatch }) => {
  const handleOnChange = (e) => {
    const value = e.target.value;

    if (!/^\d*/.test(value)) return;

    dispatch({ type: "SET_OTP", payload: value });
  };

  const handleVerify = () => {
    if (!state.otp.length !== 4) {
      dispatch({ type: "SET_ERROR", payload: "Invalid otp" });
    }

    dispatch({ type: "LOGIN_SUCCESS" });
  };

  return (
    <div>
      <h2>Otp Validation</h2>
      <input
        type="text"
        placeholder="Enter Otp here"
        value={state.otp}
        onChange={handleOnChange}
      />
      <button onClick={handleVerify} disabled={!state.otp}>
        Verify Otp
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
