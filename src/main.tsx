import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import ErrorPage from './pages/ErrorPage';
import Home from './pages/Home';
import Login from './pages/Login';
import Logout from './pages/Logout';
import AuthLayout from './components/AuthLayout';
import Feed from './pages/Feed';
import Articles from './pages/Articles';
import Gifs from './pages/Gifs';
import Colleagues from './pages/Colleagues';
import RegisterUser from './pages/RegisterUser';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import { UserProvider } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { loader } from './components/loader';

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <UserProvider>
        <Layout />
      </UserProvider>
    ),
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: '/feed', element: <Feed />, loader: loader },
      { path: '/articles', element: <Articles />, loader: loader },
      { path: '/gifs', element: <Gifs />, loader: loader },
      { path: '/colleagues', element: <Colleagues />, loader: loader },
    ],
  },

  {
    path: '/auth',
    element: (
      <UserProvider>
        <AuthLayout />
      </UserProvider>
    ),
    errorElement: <ErrorPage />,
    children: [
      { path: 'login', element: <Login /> },
      { path: 'register-user', element: <RegisterUser />, loader: loader },
      { path: 'logout', element: <Logout /> },
      { path: 'forgot-password', element: <ForgotPassword /> },
      { path: 'reset-password/:userId/:token', element: <ResetPassword /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ToastContainer
        autoClose={3000}
        position="bottom-right"
        hideProgressBar={true}
        closeOnClick={true}
        theme="dark"
      />
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>
);
