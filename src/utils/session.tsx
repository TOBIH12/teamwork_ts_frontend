import * as AuthTypes from '../types/authFlow.types';

export const clearSession = () => {
  localStorage.removeItem('session_data');
};

export const getValidSession = (): AuthTypes.SessionData | null => {
  const raw = localStorage.getItem('session_data') as string;
  if (!raw) return null;
  const parsedData: AuthTypes.SessionData = JSON.parse(raw);

  try {
    if (Date.now() >= parsedData.expiresAt) {
      clearSession();
      return null;
    }
    return parsedData;
  } catch {
    clearSession();
    return null;
  }
};
