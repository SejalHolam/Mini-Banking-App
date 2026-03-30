import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com"; // mock API

//Send Otp (mock)
export const sendOtp = async (phone) => {
  try {
    const response = await fetch(`${BASE_URL}/posts?type=sendOtp`);

    if (!response.ok) {
      throw new Error("Failed to send Otp");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};

//Verify Otp (mock)

export const verifyOtp = async (otp) => {
  try {
    const response = await axios.get(`${BASE_URL}/posts?type=verifyOtp`);

    return response.data;
  } catch (error) {
    throw error;
  }
};
