import axios from 'axios';

const API_URL = '{{url}}/api';  // URL của API server

// Đăng ký người dùng
export const registerUser = async (username: string, email: string, password: string, phonenumber: number) => {
  try {
    const response = await axios.post(`${API_URL}/register`, {
      username,
      email,
      password,
      phonenumber
    });
    return response.data;
  } catch (error) {
    throw new Error('Registration failed');
  }
};

// Đăng nhập người dùng
export const loginUser = async (email: string, password: string) => {
  try {
    const response = await axios.post(`${API_URL}/login`, {
      email,
      password
    });
    return response.data;
  } catch (error) {
    throw new Error('Login failed');
  }
};
