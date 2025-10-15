import axios from 'axios';

const API_BASE_URL = "https://localhost:7096/api";

export const generateOtp = async (emailAddress) => {
  const response = await axios.post(`${API_BASE_URL}/Auth/GeneratedOTP`, { emailAddress });
  return response.data;
};


