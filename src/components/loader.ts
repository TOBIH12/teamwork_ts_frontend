import { redirect } from 'react-router-dom';
import { getValidSession } from '../utils/session';
import { QueryClient } from '@tanstack/react-query';

export const loader = () => {
  const queryClient = new QueryClient();
  const sessionData = getValidSession();
  if (!sessionData) {
    queryClient.clear();
    return redirect('/auth/login');
  }
};
