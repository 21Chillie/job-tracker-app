"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ButtonLinkProps } from "@/types/global.type";

export default function ButtonLink({
  target,
  children,
  href,
  variant = "default",
  size = "default",
  className,
}: ButtonLinkProps) {
  return (
    <Link target={target} href={href} className={buttonVariants({ variant, size, className })}>
      {children}
    </Link>
  );
}
