import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2c-4.97 0-9 4.03-9 9 0 3.02 1.5 5.7 3.75 7.4-1.25 1.1-2.25 2.6-2.25 4.6h15c0-2-1-3.5-2.25-4.6A8.93 8.93 0 0021 11c0-4.97-4.03-9-9-9z" />
      <path d="M12 11.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
      <path d="M2 22h20" />
    </svg>
  );
}
