import React from 'react';

interface BirdMarkProps {
  className?: string;
}

export const BirdMark: React.FC<BirdMarkProps> = ({className = 'w-5 h-5'}) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M21.5,12.5 C20.8,11.3 19.3,10.6 18,10.9 C17.3,9.4 15.8,8.4 14.1,8.4 C13.7,8.4 13.3,8.5 13,8.6 C12.6,6.3 10.5,4.5 8,4.5 C5.2,4.5 3,6.7 3,9.5 C3,9.9 3.1,10.3 3.2,10.6 C2,11.4 1.2,12.8 1.2,14.4 C1.2,16.9 3.2,18.9 5.7,18.9 L18.5,18.9 C20.4,18.9 22,17.3 22,15.4 C22,14.3 21.8,13.3 21.5,12.5 Z M8.5,8.8 C8.8,8.8 9.1,9.1 9.1,9.4 C9.1,9.7 8.8,10 8.5,10 C8.2,10 7.9,9.7 7.9,9.4 C7.9,9.1 8.2,8.8 8.5,8.8 Z"
    />
  </svg>
);
