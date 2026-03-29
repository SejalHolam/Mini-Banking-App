import React from "react";

const LoginScreen = ({ state, dispatch }) => {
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


    dispatch({ type: "SET_PHONE_NUM", payload: value });
  };

  const handleSendOtp = () => {
    if (state.phoneNum.length !== 10) {
      dispatch({ type: "SET_ERROR", payload: "Please enter valid 10 digit" });
      return;
    }

    dispatch({ type: "NEXT_STEP" });
  };

  return (
    <div>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Enter phone number here"
        value={state.phoneNum}
        onChange={handleChange}
      />
      <button onClick={handleSendOtp} disabled={state.phoneNum.length !== 10}>
        Send Otp
      </button>

      {state.error && <p style={{ color: "red" }}>{state.error}</p>}
    </div>
  );
};

export default LoginScreen;
