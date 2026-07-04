"use client";

import Link from "next/link";
import React from "react";

type Props = React.PropsWithChildren<{
  href?: string;
  className?: string;
}>;

export default function Button({ href, children, className }: Props) {
  const base = "btn" + (className ? ` ${className}` : "");

  if (href) {
    return (
      <Link href={href} className={base}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={base}>
      {children}
    </button>
  );
}
