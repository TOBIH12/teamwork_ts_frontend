import type { ReactNode } from 'react';

type ButtonProps = {
  type: 'submit' | 'reset' | 'button' | undefined;
  buttonStyle: string;
  icon?: ReactNode;
  buttonText?: string;
  title: string;
  disabled?: boolean;
};

const Button = ({ type, icon, buttonText, buttonStyle, title, disabled }: ButtonProps) => {
  return (
    <button type={type} className={buttonStyle} title={title} disabled={disabled}>
      {icon} {buttonText}
    </button>
  );
};

export default Button;
