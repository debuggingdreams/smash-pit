import React from 'react';
import burgerSvg from '../assets/burger.svg';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'custom';
  pitTextColor?: string;
  className?: string;
  badgeClassName?: string;
  imgClassName?: string;
  smashClassName?: string;
  pitClassName?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  pitTextColor = 'text-[#212529]',
  className = '',
  badgeClassName = '',
  imgClassName = '',
  smashClassName = '',
  pitClassName = '',
}) => {
  // Size mapping
  let sizeTextClass = 'text-2xl sm:text-3xl';
  let badgePaddingClass = 'mx-1.5 sm:mx-2 px-1.5 py-1';
  let defaultImgHeightClass = 'h-6 sm:h-8';

  if (size === 'sm') {
    sizeTextClass = 'text-xl sm:text-2xl';
    badgePaddingClass = 'mx-1 px-1 py-0.5';
    defaultImgHeightClass = 'h-5 sm:h-6';
  } else if (size === 'lg') {
    sizeTextClass = 'text-3xl sm:text-4xl';
    badgePaddingClass = 'mx-2 px-2 py-1';
    defaultImgHeightClass = 'h-8 sm:h-10';
  } else if (size === 'xl') {
    sizeTextClass = 'text-5xl sm:text-7xl md:text-8xl';
    badgePaddingClass = 'mx-2 sm:mx-3 px-2 sm:px-3 py-1 sm:py-1.5';
    defaultImgHeightClass = 'h-10 sm:h-16 md:h-20';
  } else if (size === 'custom') {
    sizeTextClass = '';
    badgePaddingClass = 'mx-2 px-2 py-1';
    defaultImgHeightClass = 'h-7 sm:h-9';
  }

  const finalImgClass = imgClassName || `${defaultImgHeightClass} w-auto object-contain`;

  return (
    <div
      className={`flex items-center font-display font-black tracking-wider uppercase select-none ${sizeTextClass} ${className}`}
    >
      <span className={`text-[#E50914] ${smashClassName}`}>SMASH</span>
      <div
        className={`bg-white border border-gray-200 shadow-md rounded-xl sm:rounded-2xl flex items-center justify-center rotate-[-5deg] transition-transform hover:rotate-0 ${badgePaddingClass} ${badgeClassName}`}
      >
        <img
          src={burgerSvg}
          alt="Smash Pit Burger Logo"
          className={finalImgClass}
          onError={(e) => {
            // Fallback to /burger.svg if asset import fails
            (e.target as HTMLImageElement).src = '/burger.svg';
          }}
        />
      </div>
      <span className={`${pitTextColor} ${pitClassName}`}>PIT</span>
    </div>
  );
};
