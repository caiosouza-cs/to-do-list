import React from 'react';

interface TasklyLogoProps {
  iconSize?: number;
  fontSize?: number;
  className?: string;
  white?: boolean;
}

export default function TasklyLogo({
  iconSize = 42,
  fontSize = 36,
  className = '',
  white = false,
}: TasklyLogoProps) {
  const baseColor = white ? '#FFFFFF' : '#333C4D';
  const checkColor = white ? '#FFFFFF' : '#16A34A';

  return (
    <div
      className={`flex items-center gap-2 ${className}`}
      style={{ color: baseColor }}
      aria-label="Taskly"
    >
      {/* Ícone com setinha verde */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
      >
        <path d="M12 2a10 10 0 0 1 7.38 16.75" stroke={baseColor} />
        <path d="m16 9-5.5 5.5L8 12" stroke={checkColor} strokeWidth="2.4" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" stroke={baseColor} />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" stroke={baseColor} />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" stroke={baseColor} />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" stroke={baseColor} />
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
          fill={baseColor}
        >
          Taskly
        </text>
      </svg>
    </div>
  );
}
