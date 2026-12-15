"use client";

import { createFormHook, revalidateLogic } from "@tanstack/react-form-nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";
import z from "zod";

import { ButtonSubmit } from "@/components/form-input/button-submit";
import InputTextField from "@/components/form-input/input-text-field";
import { fieldContext, formContext } from "@/lib/hooks/create-form.hook";
import { emailSchema, type EmailSchemaType } from "@/lib/mail-checker";

export const { useAppForm, withForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    InputTextField,
  },
  formComponents: {
    ButtonSubmit,
  },
});

const validationLogic = revalidateLogic();

const emailSchemaReset = z.object({
  email: emailSchema,
});

type ResetPasswordStep = "email" | "otp" | "reset";

// TODO: finish this hooks
export function usePasswordReset() {
  const [resetStep, setResetStep] = useState<ResetPasswordStep>("email");
  const router = useRouter();

  const defaultValues: { email: EmailSchemaType } = { email: "" };

  const emailForm = useAppForm({
    defaultValues,
    validationLogic,
    validators: {
      onDynamicAsyncDebounceMs: 500,
      onDynamic: emailSchemaReset,
    },
    onSubmit: async ({ value }) => {
      console.log(value);
      setResetStep("otp");
      router.push(`/reset-password?email=${value.email}`);
    },
  });

  return { resetStep, setResetStep, emailForm };
}
