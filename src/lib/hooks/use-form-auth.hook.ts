import { createFormHook, revalidateLogic } from "@tanstack/react-form-nextjs";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { ButtonSubmit } from "@/components/form-input/button-submit";
import InputPasswordField from "@/components/form-input/input-password";
import InputTextField from "@/components/form-input/input-text-field";
import { fieldContext, formContext } from "@/lib/hooks/create-form.hook";
import { emailSignIn, emailSignUp } from "@/services/auth/auth-email.server";
import {
  SignInFormSchema,
  SignInFormSchemaType,
  SignUpFormSchema,
  SignUpFormSchemaType,
} from "@/types/auth.type";

export const { useAppForm, withForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    InputTextField,
    InputPasswordField,
  },
  formComponents: {
    ButtonSubmit,
  },
});

const validationLogic = revalidateLogic();

const signInDefaultValues: SignInFormSchemaType = {
  email: "",
  password: "",
};

const signUpDefaultValues: SignUpFormSchemaType = {
  fullName: "",
  email: "",
  password: "",
};

export function useFormSignIn() {
  const router = useRouter();

  const form = useAppForm({
    defaultValues: signInDefaultValues,
    validationLogic,
    validators: {
      onDynamicAsyncDebounceMs: 500,
      onDynamic: SignInFormSchema,
    },

    onSubmit: async ({ value }) => {
      const res = await emailSignIn(value);

      if (!res.success) {
        toast.error(res.statusText.replaceAll("_", " "), {
          description: res.message,
          duration: 3000,
        });

        router.push(res.redirectURL);
      }

      router.push(res.redirectURL);
    },
  });

  return form;
}

export function useFormSignUp() {
  const form = useAppForm({
    defaultValues: signUpDefaultValues,
    validationLogic,
    validators: {
      onDynamicAsyncDebounceMs: 500,
      onDynamic: SignUpFormSchema,
    },

    onSubmit: async ({ value }) => {
      const res = await emailSignUp(value);

      if (res && !res.success) {
        toast.error(res.statusText.replaceAll("_", " "), {
          description: res.message,
          duration: 3000,
        });
      }
    },
  });

  return form;
}
