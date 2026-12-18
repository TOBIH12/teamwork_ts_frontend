import { useContext, useState } from 'react';
import UserContext from './TypeContext';
import * as AuthTypes from '../types/authFlow.types';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import * as Session from '../utils/session';
import { fetchData } from '../config/fetch.config';

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [error, setError] = useState<string>('');

  const queryClient = useQueryClient();

  const ONE_DAY_MS = 24 * 60 * 60 * 1000;

  const { data: user, isLoading } = useQuery({
    queryKey: ['userData'],
    queryFn: async () => {
      const response = await fetchData('/users/getMe');
      if (!response) {
        return null;
      }
      return response.data;
    },
    staleTime: Infinity,
    retry: false,
    enabled: () => Boolean(Session.getValidSession()),
  });

  const login = (userAuthData: AuthTypes.SessionData) => {
    const sessionData = {
      ...userAuthData,
      expiresAt: Date.now() + ONE_DAY_MS,
    };
    localStorage.setItem('session_data', JSON.stringify(sessionData));
    setError('');
  };

  const logout = () => {
    queryClient.setQueryData(['userData'], null);
    queryClient.removeQueries();
    localStorage.removeItem('session_data');
    setError('');
  };

  return (
    <UserContext.Provider value={{ user, login, logout, error, isLoading }}>
      {children}
    </UserContext.Provider>
  );
};

export const UserAuth = (): AuthTypes.AuthContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('UserAuth must be used within an AuthProvider');
  }

  return context;
};
