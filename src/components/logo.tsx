import * as React from 'react';

export function Logo() {
  return (
    <>
      {/* Light Mode Logo */}
      <svg
        width="160"
        height="40"
        viewBox="0 0 160 40"
        className="dark:hidden"
        aria-label="Centro Educativo Carrusel Logo"
      >
        <defs>
          <linearGradient id="sun-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#FBC02D', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#D32F2F', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        {/* Icon */}
        <g transform="translate(5, 5)">
          <circle cx="15" cy="15" r="14" fill="url(#sun-gradient)" />
          <path d="M 15,1 A 14,14 0 0,1 29,15" fill="none" stroke="#0B3D91" strokeWidth="2" />
          <path d="M 1,15 A 14,14 0 0,1 15,29" fill="none" stroke="#2E7D32" strokeWidth="2" />
          <circle cx="15" cy="15" r="4" fill="#FFFFFF" />
        </g>
        {/* Text */}
        <text
          x="45"
          y="26"
          fontFamily="Poppins, sans-serif"
          fontSize="16"
          fontWeight="bold"
          fill="#0B3D91"
        >
          CE Carrusel
        </text>
      </svg>

      {/* Dark Mode Logo */}
      <svg
        width="160"
        height="40"
        viewBox="0 0 160 40"
        className="hidden dark:block"
        aria-label="Centro Educativo Carrusel Logo Dark"
      >
        {/* Icon */}
        <g transform="translate(5, 5)">
          <circle cx="15" cy="15" r="14" fill="#F0F8FF" opacity="0.1" />
          <path d="M 15,1 A 14,14 0 0,1 29,15" fill="none" stroke="#F0F8FF" strokeWidth="2" opacity="0.8" />
          <path d="M 1,15 A 14,14 0 0,1 15,29" fill="none" stroke="#F0F8FF" strokeWidth="2" opacity="0.6" />
          <circle cx="15" cy="15" r="4" fill="#F0F8FF" />
        </g>
        {/* Text */}
        <text
          x="45"
          y="26"
          fontFamily="Poppins, sans-serif"
          fontSize="16"
          fontWeight="bold"
          fill="#FFFFFF"
        >
          CE Carrusel
        </text>
      </svg>
    </>
  );
}
