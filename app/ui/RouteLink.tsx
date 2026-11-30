"use client";

import Link, { useLinkStatus } from "next/link";
import type { ComponentProps } from "react";
import { createPortal } from "react-dom";
import RouteLoading from "./RouteLoading";

function PendingIndicator() {
  const { pending } = useLinkStatus();
  return pending ? createPortal(<RouteLoading />, document.body) : null;
}

export default function RouteLink({ children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link {...props}>
      {children}
      <PendingIndicator />
    </Link>
  );
}
