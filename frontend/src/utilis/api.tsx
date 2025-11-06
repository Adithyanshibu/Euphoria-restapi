// utils/api.js
import axios from 'axios';

const API_BASE = 'http://localhost:8000';

export const fetchData = async (endpoint) => {
  try {
    const res = await axios.get(`${API_BASE}/${endpoint}/`);
    return res.data;
  } catch (err) {
    console.error(err);
    return [];
  }
};

const AUTH_BASE = 'http://localhost:8000/auth';

export const signup = async (
  username: string,
  password: string,
  first_name: string,
  last_name: string
) => {
  return axios.post(`${AUTH_BASE}/users/`, {
    username,
    password,
    first_name,
    last_name,
  });
};

export const login = async (username: string, password: string) => {
  return axios.post(`${AUTH_BASE}/jwt/create/`, { username, password });
};

export const getUser = async (token: string) => {
  return axios.get(`${AUTH_BASE}/users/me/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};
