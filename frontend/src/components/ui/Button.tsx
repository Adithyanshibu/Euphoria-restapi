import React from 'react';

interface PrimaryButtonProps {
  label?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label = 'Shop Now',
  onClick,
  disabled = false,
  className = '',
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-[250px] h-[61px]
        bg-white text-black text-lg font-semibold
        rounded-[8px]
        px-[72px] py-[16px]
        flex items-center justify-center
        gap-[12px]
        transition-opacity duration-300
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'}
        ${className}
      `}
    >
      {label}
    </button>
  );
};

export default PrimaryButton;
