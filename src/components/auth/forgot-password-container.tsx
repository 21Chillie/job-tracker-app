"use client";

import { useState } from "react";

import ForgotPasswordEmail from "@/components/auth/forgot-password-email";
import ForgotPasswordForm from "@/components/auth/forgot-password-form";
import { ForgotPasswordOtp } from "@/components/auth/forgot-password-otp";
import { ForgotPasswordStep } from "@/types/auth.type";

export default function ForgotPasswordContainer() {
  // TODO: add react dispatch action in useState, e.g. setStep or setEmail
  const [step] = useState<ForgotPasswordStep>("email");
  const [email] = useState<string>("");

  if (step === "email") {
    return <ForgotPasswordEmail />;
  }

  if (step === "otp") {
    return <ForgotPasswordOtp email={email} />;
  }

  return <ForgotPasswordForm />;
}
