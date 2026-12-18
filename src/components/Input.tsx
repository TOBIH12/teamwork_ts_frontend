import type { ReactNode } from 'react';
import type { FieldValues, Path, UseFormRegister } from 'react-hook-form';

type InputProps<T extends FieldValues> = {
  formStyle: string;
  type: string;
  value?: string;
  placeholder: string;
  name: Path<T>;
  icon?: ReactNode;
  eyeIcon?: ReactNode;
  register?: UseFormRegister<T>;
};

const Input = <T extends FieldValues>({
  type,
  placeholder,
  name,
  icon,
  eyeIcon,
  formStyle,
  register,
}: InputProps<T>) => {
  return (
    <div className={formStyle}>
      {icon}
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className="text-md w-full focus:outline-none"
        {...(register && { ...register(name) })}
      />
      {eyeIcon}
    </div>
  );
};

export default Input;
