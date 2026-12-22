import React, { ReactNode } from 'react';

interface ContainerBoxProps {
  name: string;
  children?: ReactNode;
  className?: string;
}

export default function ContainerBox({
  name,
  children,
  className = '',
}: ContainerBoxProps) {
  return (
    <section
      aria-label={name}
      className={`relative w-[min(780px,calc(100vw-2rem))] bg-[#D7F3FF]/95 dark:bg-[#31466A]/95 backdrop-blur-[2px] rounded-[22px] ring-[4px] ring-[#1DA4A4] shadow-xl shadow-cyan-950/30 dark:shadow-black/45 overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between w-full h-[42px] px-5 bg-[#1DA4A4] dark:bg-[#173061]">
        <span className="text-amber-50 dark:text-[#FDEBA1] text-xl font-medium tracking-wide">
          {name}
        </span>
        <div
          className="flex items-center gap-1.5 opacity-80"
          aria-hidden="true"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#D7F3FF]/70 dark:bg-[#FDEBA1]/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D7F3FF]/70 dark:bg-[#FDEBA1]/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D7F3FF]/70 dark:bg-[#FDEBA1]/60" />
        </div>
      </div>

      <div className="p-5 sm:px-8 sm:py-6">{children}</div>
    </section>
  );
}
