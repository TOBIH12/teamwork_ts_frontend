import { getValidSession } from '../utils/session';

export const postData = async <T>(url: string, data: T, hasImage: boolean): Promise<any> => {
  const formData = new FormData();
  formData.append('data', JSON.stringify(data));

  const sessionData = getValidSession();

  const baseURL = import.meta.env.VITE_FRONTEND_BASE_URL;

  if (!sessionData && window.location.pathname !== '/auth/login') {
    window.location.href = '/auth/login';
    return;
  }

  const headers = new Headers({
    Accept: 'application/json',
    'Access-Control-Allow-Credentials': 'true',
    Authorization: `Bearer ${sessionData?.token || ''}`,
    'Content-Type': 'application/json',
  });

  if (hasImage) {
    headers.delete('Content-Type');
  }

  try {
    const payload = formData.get('data');
    const response = await fetch(baseURL + url, {
      method: 'POST',
      headers: headers,
      credentials: 'include',
      body: hasImage ? payload : JSON.stringify(data),
      signal: AbortSignal.timeout(25000),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error);
    }
    return await response.json();
  } catch (err: any) {
    if (err.name === 'TimeoutError' || err.name === 'AbortError') {
      throw new Error('Request timed out. Please try again later.');
    }
    throw err;
  }
};

export const fetchData = async (url: string): Promise<any> => {
  const sessionData = getValidSession();

  const baseURL = import.meta.env.VITE_FRONTEND_BASE_URL;

  if (!sessionData && window.location.pathname !== '/auth/login') {
    window.location.href = '/auth/login';
    return;
  }

  const headers = new Headers({
    Accept: 'application/json',
    'Access-Control-Allow-Credentials': 'true',
    Authorization: `Bearer ${sessionData?.token || ''}`,
  });

  try {
    const response = await fetch(baseURL + url, {
      method: 'GET',
      headers: headers,
      credentials: 'include',
      signal: AbortSignal.timeout(25000),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error);
    }
    return await response.json();
  } catch (err: any) {
    if (err.name === 'TimeoutError' || err.name === 'AbortError') {
      throw new Error('Request timed out. Please try again later.');
    }
    throw err;
  }
};
