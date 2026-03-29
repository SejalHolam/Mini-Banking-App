import React from "react";
import { useReducer } from "react";
import LoginScreen from "./screens/LoginScreen";
import OtpScreen from "./screens/OtpScreen";
import Dashboard from "./screens/Dashboard";

const initialState = {
  phoneNum: "",
  otp: "",
  step: "login", // login || otp || dashboard
  error: "",
  message: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_PHONE_NUM":
      return { ...state, phoneNum: action.payload, error: "" };

    case "SET_OTP":
      return { ...state, otp: action.payload, error: "" };

    case "NEXT_STEP":
      return { ...state, step: "otp", message: "Otp Sent Successfully!" };

    case "GO_BACK":
      return { ...state, step: "login", error: "", otp: "", message: "" };

    case "LOGIN_SUCCESS":
      return { ...state, step: "dashboard" };

    case "SET_ERROR":
      return { ...state, error: action.payload };

    default:
      return state;
  }
}

const App = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      {state.step === "login" && (
        <LoginScreen state={state} dispatch={dispatch} />
      )}
      {state.step === "otp" && <OtpScreen state={state} dispatch={dispatch} />}
      {state.step === "dashboard" && <Dashboard state={state} />}
    </div>
  );
};

export default App;
