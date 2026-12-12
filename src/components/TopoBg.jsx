import React from "react";

export default function TopoBg({ className = "", color = "currentColor" }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1200 800"
      fill="none"
    >
      <g stroke={color} strokeWidth="1">
        <path d="M-100,500 C200,450 400,480 600,440 C800,400 1000,460 1300,420" opacity="0.4" />
        <path d="M-100,460 C200,410 400,440 600,400 C800,360 1000,420 1300,380" opacity="0.3" />
        <path d="M-100,420 C200,370 400,400 600,360 C800,320 1000,380 1300,340" opacity="0.25" />
        <path d="M-100,540 C200,490 400,520 600,480 C800,440 1000,500 1300,460" opacity="0.3" />
        <path d="M-100,580 C200,530 400,560 600,520 C800,480 1000,540 1300,500" opacity="0.2" />
        <path d="M-100,380 C200,330 400,360 600,320 C800,280 1000,340 1300,300" opacity="0.2" />
        <path d="M-100,340 C200,290 400,320 600,280 C800,240 1000,300 1300,260" opacity="0.15" />
        <path d="M-100,620 C200,570 400,600 600,560 C800,520 1000,580 1300,540" opacity="0.15" />
      </g>
    </svg>
  );
}