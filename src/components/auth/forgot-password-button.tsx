"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ForgotPassword() {
  const pathname = usePathname();

  if (pathname !== "/sign-in") return null;

  return (
    <Link
      href={"/reset-password"}
      className="text-muted-foreground underline transition-colors hover:cursor-pointer hover:text-foreground"
    >
      Forgot Password?
    </Link>
  );
}
