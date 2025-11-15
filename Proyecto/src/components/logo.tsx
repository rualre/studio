import * as React from 'react';

export function Logo() {
  return (
    <>
      {/* Light Mode Logo */}
      <svg
        width="200"
        height="50"
        viewBox="0 0 200 60"
        className="dark:hidden"
        aria-label="Centro Educativo Carrusel Logo"
      >
        <g transform="translate(0, 5)">
          {/* Outer circle */}
          <circle cx="30" cy="30" r="24.5" fill="#0B3D91" stroke="#0B3D91" strokeWidth="1"/>
          
          {/* Inner white circle for text path */}
          <circle cx="30" cy="30" r="20" fill="none" />
          
          {/* Text on a path */}
          <path id="circlePath" d="M10,30 a20,20 0 1,1 40,0 a20,20 0 1,1 -40,0" fill="none"/>
          <text fill="#FFFFFF" fontWeight="bold" fontSize="7.5">
            <textPath href="#circlePath" startOffset="50%" textAnchor="middle">
              CENTRO EDUCATIVO  CARRUSEL
            </textPath>
          </text>

          {/* Inner content */}
          <g>
            {/* Mountains */}
            <path d="M18 32 C 22 24, 28 24, 32 32 L 42 32 L 30 20 Z" fill="#2E7D32" />
            <path d="M22 32 C 26 26, 32 26, 36 32 L 46 32 L 34 22 Z" fill="#2E7D32" />

            {/* Sun */}
            <circle cx="40" cy="22" r="3" fill="#FBC02D" />

            {/* Icons */}
            <g transform="translate(14, 33) scale(0.6)">
                {/* Microscope */}
                <path d="M10 2 Q 12 0, 14 2 L 16 4 L 14 6 Q 12 8, 10 6 Z" fill="#FBC02D"/>
                <rect x="11.5" y="6" width="3" height="8" fill="#FBC02D"/>
                <path d="M8 14 H 20 V 16 H 8 Z" fill="#FBC02D"/>
                <path d="M10 16 H 18 V 18 H 10 Z" fill="#FBC02D"/>

                {/* Palette */}
                <path d="M25 6 C 22 2, 38 2, 35 6 C 42 10, 38 20, 31 18 C 24 20, 18 10, 25 6 Z" fill="#FBC02D"/>
                <circle cx="28" cy="8" r="1.5" fill="#D32F2F" />
                <circle cx="34" cy="8" r="1.5" fill="#0B3D91" />
                <circle cx="31" cy="12" r="1.5" fill="#2E7D32" />
                <path d="M30 13 L 40 20 L 42 18 Z" fill="#0B3D91"/>

                {/* Book */}
                <path d="M44 4 H 56 V 18 H 44 Z" stroke="#0B3D91" fill="white" strokeWidth="1.5"/>
                <rect x="45" y="7" width="10" height="1.5" fill="#0B3D91"/>
                <rect x="45" y="11" width="10" height="1.5" fill="#0B3D91"/>
                <rect x="45" y="15" width="10" height="1.5" fill="#0B3D91"/>
            </g>
          </g>
        </g>
        {/* Ribbon */}
        <g transform="translate(0, 10)">
            <path d="M 5 45 L 65 45 L 70 55 L 0 55 Z" fill="#D32F2F"/>
            <text x="35" y="52" textAnchor="middle" fill="white" fontSize="6.5" fontWeight="bold">FORMACIÓN EN VALORES</text>
        </g>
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
