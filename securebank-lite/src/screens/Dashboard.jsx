import React from "react";

const Dashboard = (state) => {
  return (
    <div>
      <h2>Welcome 🎉</h2>
      <p>Logged in with: {state.phone}</p>

      <h3>Dashboard</h3>
    </div>
  );
};

export default Dashboard;
