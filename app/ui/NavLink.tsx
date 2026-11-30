"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import RouteLink from "./RouteLink";

type NavLinkProps = {
  className: string;
  text: string;
  target: string;
  onClick?: () => void;
};

export function NavLink({ className, text, target, onClick }: NavLinkProps) {
  const isCurrentPage = usePathname() === target;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    onClick?.();

    if (isCurrentPage) {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  };

  return (
    <RouteLink href={target} className={className} onClick={handleClick} aria-current={isCurrentPage ? "page" : undefined}>
      {text}
    </RouteLink>
  );
}
