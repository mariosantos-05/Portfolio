import Image from 'next/image';
import React from 'react';

interface ButtonProps {
  onClick?: () => void;
  lightIconSrc: string;
  darkIconSrc: string;
  label: string;
  isActive?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  onClick,
  lightIconSrc,
  darkIconSrc,
  label,
  isActive = false,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open ${label} window`}
      aria-pressed={isActive}
      className="group relative flex flex-col items-center justify-end gap-2 p-2 rounded-2xl cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DA4A4] dark:focus-visible:outline-[#FDEBA1]"
    >
      <div className="relative w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-24 flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-1">
        <Image
          src={lightIconSrc}
          alt=""
          width={112}
          height={100}
          className="block dark:hidden w-full h-full object-contain"
        />
        <Image
          src={darkIconSrc}
          alt=""
          width={112}
          height={100}
          className="hidden dark:block w-full h-full object-contain"
        />
      </div>

      <span className="text-center text-xl sm:text-2xl md:text-[32px] leading-tight text-slate-900 dark:text-[#FDEBA1] tracking-tight">
        {label}
      </span>

      <span
        aria-hidden="true"
        className={`h-1.5 w-6 rounded-full transition-opacity duration-200 ${
          isActive
            ? 'opacity-100 bg-[#1DA4A4] dark:bg-[#FDEBA1]'
            : 'opacity-0 group-hover:opacity-40 bg-[#1DA4A4] dark:bg-[#FDEBA1]'
        }`}
      />
    </button>
  );
};

export default Button;
