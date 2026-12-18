import { RiGroupLine } from 'react-icons/ri';
import TeamworkLogo from '../components/TeamworkLogo';
import CreateUserForm from '../components/CreateUserForm';
import * as AuthTypes from '../types/authFlow.types';
import { useState, type SubmitEvent } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { postData } from '../config/fetch.config';

const RegisterUser = () => {
  const userObj: AuthTypes.RegisterUserInput = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    gender: '',
    jobRole: '',
    department: '',
    address: '',
  };
  const navigate = useNavigate();
  const [error, setError] = useState<string>('');

  const genderOptions = ['male', 'female'];
  const jobRoleOptions = ['admin', 'employee'];

  const registerUser = async (apiData: AuthTypes.RegisterUserInput) => {
    setError('');
    try {
      await postData('/users/admin/createUser', apiData, false).then((response) => {
        apiData = userObj;
        toast.success('User registered successfully!');
        navigate('/colleagues');
        if (!response.data) {
          return setError("Error: Couldn't register user, please try again");
        }
      });
    } catch (err: any) {
      setError(`Error: ${err.message}`);
    }
  };

  const { mutate, isPending } = useMutation({
    mutationFn: registerUser,
  });

  const handleRegister = async (
    e: SubmitEvent<HTMLFormElement>,
    apiData: AuthTypes.RegisterUserInput
  ) => {
    e.preventDefault();
    mutate(apiData);
  };

  return (
    <div className="w-full h-full flex flex-col items-center p-4 select-none">
      <TeamworkLogo
        logoStyle="flex gap-2 items-center my-8 cursor-pointer"
        logoIcon={<RiGroupLine className="theme_background text-white p-2 rounded-xl" size={35} />}
        logoTextStyle="text-2xl font-semibold"
      />
      <div className="w-full md:w-md my-2 flex flex-col items-center bg-white border border-gray-300 rounded-xl mx-auto p-6 shadow-lg">
        <h1 className="text-2xl font-semibold mt-4">Register User</h1>
        <p className="text-gray-500 text-md text-center my-4">
          Input neccessary details to register new account.
        </p>

        <CreateUserForm
          handleRegister={handleRegister}
          genderOptions={genderOptions}
          jobRoleOptions={jobRoleOptions}
          error={error}
          loading={isPending}
        />
      </div>
    </div>
  );
};

export default RegisterUser;
