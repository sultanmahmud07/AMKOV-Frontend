'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ComponentProps } from 'react';

export default function NavLink({ href, className, ...rest }: ComponentProps<typeof Link>) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      aria-current={isActive ? 'page' : undefined}
      className={clsx(
        `relative px-2 xl:px-2.5 py-1.5 whitespace-nowrap transition-colors duration-300 ease-out group z-10 ${className}`,
        isActive
          ? `font-bold text-[#3A9AFF]`
          : `text-[#023047] hover:text-[#3A9AFF]`,
        // 1. TOP-LEFT CAMERA AUTOFOCUS BRACKET
        `before:absolute before:top-0 before:left-0 before:border-t-2 before:border-l-2 before:transition-all before:duration-300 before:ease-[cubic-bezier(0.34,1.56,0.64,1)]`,
        isActive
          ? `before:w-2 before:h-2 before:border-[#3A9AFF] before:opacity-100 before:translate-x-0 before:translate-y-0`
          : `before:w-4 before:h-4 before:border-gray-300 before:opacity-0 before:-translate-x-2 before:-translate-y-2 group-hover:before:w-2 group-hover:before:h-2 group-hover:before:border-[#3A9AFF] group-hover:before:opacity-100 group-hover:before:translate-x-0 group-hover:before:translate-y-0`,
        // 2. BOTTOM-RIGHT CAMERA AUTOFOCUS BRACKET
        `after:absolute after:bottom-0 after:right-0 after:border-b-2 after:border-r-2 after:transition-all after:duration-300 after:ease-[cubic-bezier(0.34,1.56,0.64,1)]`,
        isActive
          ? `after:w-2 after:h-2 after:border-[#3A9AFF] after:opacity-100 after:translate-x-0 after:translate-y-0`
          : `after:w-4 after:h-4 after:border-gray-300 after:opacity-0 after:translate-x-2 after:translate-y-2 group-hover:after:w-2 group-hover:after:h-2 group-hover:after:border-[#3A9AFF] group-hover:after:opacity-100 group-hover:after:translate-x-0 group-hover:after:translate-y-0`
      )}
      href={href}
      {...rest}
    />
  );
}
