import { Link } from 'react-router-dom';
import Button from './Button';
import Input from './Input';
import { emailStyle, loadingButtonStyle, passwordStyle, submitButtonStyle } from './InputStyles';
import { IoArrowBack } from 'react-icons/io5';
import { useState, type SubmitEvent } from 'react';
import { FaRegCircle } from 'react-icons/fa';
import { GoEye, GoEyeClosed } from 'react-icons/go';
import z from 'zod';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod/dist/zod.js';
import { BiSolidError } from 'react-icons/bi';

const CreateUserSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z
    .string()
    .min(1, 'Email is required')
    .regex(/^\S+@\S+\.\S+$/, 'Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  gender: z.enum(['male', 'female'], 'Gender is required'),
  jobRole: z.enum(['admin', 'employee'], 'Job role is required'),
  department: z.string().min(2, 'Department is required'),
  address: z.string().min(2, 'Address is required'),
});

type CreateUserFormData = z.infer<typeof CreateUserSchema>;

type RegisterProps = {
  handleRegister: (e: SubmitEvent<HTMLFormElement>, apiData: CreateUserFormData) => void;
  error: string;
  loading?: boolean;
  firstNameValue?: string;
  lastNameValue?: string;
  emailValue?: string;
  passwordValue?: string;
  departmentValue?: string;
  addressValue?: string;
  changeInputHandler?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  changeSelectHandler?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  genderOptions?: string[];
  jobRoleOptions?: string[];
};

const CreateUserForm = ({
  handleRegister,
  error,
  loading,
  genderOptions,
  jobRoleOptions,
}: RegisterProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateUserFormData>({
    mode: 'onSubmit',
    resolver: zodResolver(CreateUserSchema),
  });

  const onSubmit: SubmitHandler<CreateUserFormData> = (_data, e) => {
    if (e) {
      handleRegister(e as SubmitEvent<HTMLFormElement>, _data);
    }
  };

  const GENDER_OPTIONS = genderOptions as string[];
  const JOB_ROLE = jobRoleOptions as string[];
  const [visible, setVisible] = useState(false);

  return (
    <form
      action="submit"
      name="createUserForm"
      className="w-full md:max-w-lg"
      onSubmit={handleSubmit(onSubmit)}
    >
      {error && <p className="bg-red-500 w-full text-white text-md">{error}</p>}
      <p className="text-sm text-left font-semibold">First Name</p>
      <Input<CreateUserFormData>
        formStyle={emailStyle}
        type="text"
        placeholder="First Name"
        name="firstName"
        register={register}
      />
      {errors.firstName && (
        <div className="flex items-center gap-1">
          <BiSolidError className="text-red-500" />
          <p className="text-red-500 text-sm">{errors.firstName.message}</p>
        </div>
      )}

      <p className="text-sm text-left font-semibold">Last Name</p>
      <Input<CreateUserFormData>
        formStyle={emailStyle}
        type="text"
        placeholder="Last Name"
        name="lastName"
        register={register}
      />
      {errors.lastName && (
        <div className="flex items-center gap-1">
          <BiSolidError className="text-red-500" />
          <p className="text-red-500 text-sm">{errors.lastName.message}</p>
        </div>
      )}

      <p className="text-sm text-left font-semibold">Email</p>
      <Input<CreateUserFormData>
        formStyle={emailStyle}
        type="email"
        placeholder="Email"
        name="email"
        register={register}
      />
      {errors.email && (
        <div className="flex items-center gap-1">
          <BiSolidError className="text-red-500" />
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        </div>
      )}

      <p className="text-sm text-left font-semibold">Password</p>
      <Input<CreateUserFormData>
        formStyle={passwordStyle}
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
        placeholder="Enter Password"
        register={register}
      />
      {errors.password && (
        <div className="flex items-center gap-1">
          <BiSolidError className="text-red-500" />
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        </div>
      )}

      <p className="text-sm text-left font-semibold mt-4">Gender</p>
      <select
        {...register('gender', {
          required: true,
        })}
        name="gender"
        id="gender"
        className={`w-full ${emailStyle}`}
      >
        <option value="" disabled selected>
          Select gender
        </option>
        {GENDER_OPTIONS.map((gender) => (
          <option key={gender} value={gender}>
            {gender}
          </option>
        ))}
      </select>
      {errors.gender && (
        <div className="flex items-center gap-1">
          <BiSolidError className="text-red-500" />
          <p className="text-red-500 text-sm">{errors.gender.message}</p>
        </div>
      )}

      <p className="text-sm text-left font-semibold mt-4">Job Role</p>
      <select
        {...register('jobRole', {
          required: true,
        })}
        name="jobRole"
        id="jobRole"
        className={`w-full ${emailStyle}`}
      >
        <option value="" disabled selected>
          Select job role
        </option>
        {JOB_ROLE.map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </select>
      {errors.jobRole && (
        <div className="flex items-center gap-1">
          <BiSolidError className="text-red-500" />
          <p className="text-red-500 text-sm">{errors.jobRole.message}</p>
        </div>
      )}

      <p className="text-sm text-left font-semibold">Department</p>
      <Input<CreateUserFormData>
        formStyle={emailStyle}
        type="text"
        placeholder="Department"
        name="department"
        register={register}
      />
      {errors.department && (
        <div className="flex items-center gap-1">
          <BiSolidError className="text-red-500" />
          <p className="text-red-500 text-sm">{errors.department.message}</p>
        </div>
      )}

      <p className="text-sm text-left font-semibold">Address</p>
      <Input<CreateUserFormData>
        formStyle={emailStyle}
        type="text"
        placeholder="123 Main St"
        name="address"
        register={register}
      />
      {errors.address && (
        <div className="flex items-center gap-1">
          <BiSolidError className="text-red-500" />
          <p className="text-red-500 text-sm">{errors.address.message}</p>
        </div>
      )}

      {loading ? (
        <Button
          title="register"
          type="submit"
          icon={<FaRegCircle />}
          buttonStyle={loadingButtonStyle}
          disabled
        />
      ) : (
        <Button
          title="register"
          type="submit"
          buttonText="Register"
          buttonStyle={`${submitButtonStyle}`}
        />
      )}

      <Link
        to="/feed"
        className="flex text-sm justify-center items-center theme_text my-2 hover:underline"
      >
        <IoArrowBack /> back to feed
      </Link>
    </form>
  );
};

export default CreateUserForm;
