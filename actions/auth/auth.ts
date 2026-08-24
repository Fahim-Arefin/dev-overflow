"use server";

import { signOut } from "@/auth";
import ROUTES from "@/constants/routes";
import { authSchemas } from "@/lib/validations/auth";

export type AuthMode = "sign-in" | "sign-up";
export type AuthField = "email" | "password" | "name" | "username";
export type AuthFormState = {
  status: "idle" | "error" | "success";
  errors: Partial<Record<AuthField, string[]>>;
  message?: string;
  values?: Partial<Record<Exclude<AuthField, "password">, string>>;
};
export type AuthAction = (previousState: AuthFormState, formData: FormData) => Promise<AuthFormState>;

function submittedValues(formData: FormData): AuthFormState["values"] {
  return {
    email: String(formData.get("email") ?? ""),
    name: String(formData.get("name") ?? ""),
    username: String(formData.get("username") ?? ""),
  };
}

async function submitAuthForm(mode: AuthMode, formData: FormData): Promise<AuthFormState> {
  const result = authSchemas[mode].safeParse(Object.fromEntries(formData));
  if (!result.success) {
    return {
      status: "error",
      errors: result.error.flatten().fieldErrors,
      message: "Please correct the highlighted fields.",
      values: submittedValues(formData),
    };
  }

  console.log(`[${mode}] validated form data:`, result.data);

  return {
    status: "success",
    errors: {},
    message: "Form data submitted successfully.",
    values: { email: result.data.email },
  };
}

export async function signInWithCredentials(_previousState: AuthFormState, formData: FormData) {
  return submitAuthForm("sign-in", formData);
}

export async function signUpWithCredentials(_previousState: AuthFormState, formData: FormData) {
  return submitAuthForm("sign-up", formData);
}

export const handleLogout = async () => {
  await signOut({
    redirectTo: ROUTES.SIGN_IN,
  });
};
