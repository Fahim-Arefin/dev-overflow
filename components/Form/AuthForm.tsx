"use client";

import Link from "next/link";
import { useActionState, useState, type FormEvent } from "react";
import type { AuthAction, AuthFormState, AuthMode } from "@/actions/auth/auth";
import { authSchemas } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type FieldName = "email" | "password" | "name" | "username";
type AuthFormProps = { mode: AuthMode; action: AuthAction };
const initialState: AuthFormState = { status: "idle", errors: {} };
const fieldConfig: Record<FieldName, { label: string; type: string; autoComplete: string }> = {
  email: { label: "Email Address", type: "email", autoComplete: "email" },
  password: { label: "Password", type: "password", autoComplete: "current-password" },
  name: { label: "Name", type: "text", autoComplete: "name" },
  username: { label: "Username", type: "text", autoComplete: "username" },
};

export default function AuthForm({ mode, action }: AuthFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const [clientErrors, setClientErrors] = useState<AuthFormState["errors"]>({});
  const [values, setValues] = useState<Record<FieldName, string>>({
    email: "",
    password: "",
    name: "",
    username: "",
  });
  const isSignUp = mode === "sign-up";
  const fields: FieldName[] = isSignUp ? ["email", "password", "name", "username"] : ["email", "password"];

  function validateBeforeSubmit(event: FormEvent<HTMLFormElement>) {
    const result = authSchemas[mode].safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.success) {
      event.preventDefault();
      setClientErrors(result.error.flatten().fieldErrors);
      return;
    }
    setClientErrors({});
  }

  return (
    <form action={formAction} onSubmit={validateBeforeSubmit} className="mt-10 space-y-6" noValidate>
      <FieldGroup>
        {fields.map((name) => {
          const config = fieldConfig[name];
          const errors = clientErrors[name] ?? state.errors[name];
          return (
            <Field key={name} data-invalid={Boolean(errors?.length)}>
              <FieldLabel htmlFor={`auth-${mode}-${name}`} className="paragraph-medium text-dark400_light700">
                {config.label}
              </FieldLabel>
              <Input
                id={`auth-${mode}-${name}`}
                name={name}
                type={config.type}
                autoComplete={name === "password" && isSignUp ? "new-password" : config.autoComplete}
                aria-invalid={Boolean(errors?.length)}
                aria-describedby={errors?.length ? `auth-${mode}-${name}-error` : undefined}
                value={values[name]}
                onChange={(event) => {
                  setValues((current) => ({ ...current, [name]: event.target.value }));
                  if (clientErrors[name]) {
                    setClientErrors((current) => ({ ...current, [name]: undefined }));
                  }
                }}
                className="background-light900_dark300 light-border-2 min-h-12 px-4"
              />
              {errors?.length ? (
                <FieldError id={`auth-${mode}-${name}-error`} errors={errors.map((message) => ({ message }))} />
              ) : null}
            </Field>
          );
        })}
      </FieldGroup>
      {state.message ? (
        <p className={state.status === "success" ? "body-regular text-emerald-600" : "body-regular text-destructive"} role="status" aria-live="polite">
          {state.message}
        </p>
      ) : null}
      <Button type="submit" disabled={pending} className="primary-gradient min-h-12 w-full text-light-900">
        {pending ? "Please wait..." : isSignUp ? "Sign Up" : "Sign In"}
      </Button>
      <p className="paragraph-regular text-dark500_light400">
        {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
        <Link href={isSignUp ? "/sign-in" : "/sign-up"} className="paragraph-semibold primary-text-gradient">
          {isSignUp ? "Sign in" : "Sign up"}
        </Link>
      </p>
    </form>
  );
}
