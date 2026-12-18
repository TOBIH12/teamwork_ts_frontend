import { MdOutlineMailOutline } from 'react-icons/md';
import { BiSolidError } from 'react-icons/bi';
import { CiLock } from 'react-icons/ci';
import { GoEye } from 'react-icons/go';
import { GoEyeClosed } from 'react-icons/go';
import { FaRegCircle } from 'react-icons/fa';
import { useState, type SubmitEvent } from 'react';
import Button from './Button';
import Input from './Input';
import { emailStyle, loadingButtonStyle, passwordStyle, submitButtonStyle } from './InputStyles';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type SubmitHandler } from 'react-hook-form';

const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .regex(/^\S+@\S+\.\S+$/, 'Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

type LoginFormData = z.infer<typeof loginSchema>;

type LoginProps = {
  handleLogin: (e: SubmitEvent<HTMLFormElement>, dataToApi: LoginFormData) => void;
  loading?: boolean;
  error: string;
};

const LoginForm = ({ handleLogin, loading, error }: LoginProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    mode: 'onSubmit',
    resolver: zodResolver(loginSchema),
  });

  const onSubmit: SubmitHandler<LoginFormData> = (_data, e) => {
    if (e) {
      handleLogin(e as SubmitEvent<HTMLFormElement>, _data);
    }
  };

  const [visible, setVisible] = useState(false);

  return (
    <form
      action="submit"
      name="loginForm"
      className="w-full max-w-md mx-auto p-6"
      onSubmit={handleSubmit(onSubmit)}
    >
      {error && <p className="bg-red-500 w-full text-white text-md">{error}</p>}
      <p className="text-sm text-left font-semibold">Email</p>
      <Input<LoginFormData>
        formStyle={emailStyle}
        icon={<MdOutlineMailOutline className="text-gray-500 font-semibold" size={25} />}
        type="email"
        name="email"
        register={register}
        placeholder="you@email.com"
      />
      {errors.email && (
        <div className="flex items-center gap-1">
          <BiSolidError className="text-red-500" />
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        </div>
      )}

      <p className="text-sm text-left font-semibold">Password</p>
      <Input<LoginFormData>
        formStyle={passwordStyle}
        icon={<CiLock className="text-gray-500 font-semibold" size={25} />}
        eyeIcon={
          visible ? (
            <GoEye
              className="text-gray-500 font-semibold cursor-pointer"
              size={25}
              onClick={() => setVisible(false)}
            />
          ) : (
            <GoEyeClosed
              className="text-gray-500 font-semibold cursor-pointer"
              size={25}
              onClick={() => setVisible(true)}
            />
          )
        }
        type={visible ? 'text' : 'password'}
        name="password"
        register={register}
        placeholder="Enter Password"
      />
      {errors.password && (
        <div className="flex items-center gap-1">
          <BiSolidError className="text-red-500" />
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        </div>
      )}

      <Link
        to="/auth/forgot-password"
        className="flex max-w-fit text-sm align-left theme_text mb-2"
      >
        Forgot your password?
      </Link>

      {loading ? (
        <Button
          title="sign in"
          type="submit"
          icon={<FaRegCircle />}
          buttonStyle={loadingButtonStyle}
          disabled
        />
      ) : (
        <Button
          title="sign in"
          type="submit"
          buttonText="Sign in"
          buttonStyle={submitButtonStyle}
        />
      )}
    </form>
  );
};

export default LoginForm;
