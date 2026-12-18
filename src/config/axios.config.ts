import axios from 'axios';
import * as Session from '../utils/session';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_FRONTEND_BASE_URL,
  timeout: 10000,
  withCredentials: true,
  headers: {
    Accept: 'application/json',
    'Access-Control-Allow-Credentials': 'true',
  },
});

axiosInstance.interceptors.request.use((req) => {
  const sessionData = Session.getValidSession();

  if (!sessionData && window.location.pathname === '/auth/login') {
    return req;
  }

  if (!sessionData && window.location.pathname !== '/auth/login') {
    window.location.href = '/auth/login';
    return Promise.reject(new Error('No valid session found. Redirecting to login.'));
  }

  req.headers.Authorization = `Bearer ${sessionData?.token}`;
  return req;
});

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      Session.clearSession();
      window.location.href = '/auth/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
