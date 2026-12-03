import React from 'react';

interface TasklyLogoProps {
  iconSize?: number;
  fontSize?: number;
  className?: string;
}

export default function TasklyLogo({
  iconSize = 42,
  fontSize = 36,
  className = '',
}: TasklyLogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`} aria-label="Taskly">
      {/* Ícone */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="13"
          y="13"
          width="74"
          height="74"
          rx="19"
          stroke="#333C4D"
          strokeWidth="7"
        />

        <path
          d="M29 51 L44 66 L73 35"
          stroke="#36B227"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Nome */}
      <svg
        width={fontSize * 3.5}
        height={fontSize * 1.3}
        viewBox="0 0 260 75"
        aria-hidden="true"
      >
        <text
          x="8"
          y="57"
          fontFamily="Inter, Arial, sans-serif"
          fontSize="58"
          fontWeight="650"
          letterSpacing="-2.5"
          fill="#333C4D"
        >
          Taskly
        </text>
      </svg>
    </div>
  );
}
