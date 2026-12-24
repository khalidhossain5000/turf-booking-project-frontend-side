"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Eye,
  EyeOff,
  LoaderCircle,
  UserRound,
} from "lucide-react";
import { useForm } from "@tanstack/react-form";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  authValidation,
  type RegisterCredentials,
} from "@/validation/auth.validation";

type RegisterFormProps = {
  onSubmit?: (credentials: RegisterCredentials) => void | Promise<void>;
};

const roles = [
  {
    value: "PLAYER",
    label: "Player",
    description: "Book turfs",
    icon: UserRound,
  },
  {
    value: "OWNER",
    label: "Turf owner",
    description: "List your venue",
    icon: Building2,
  },
] as const;

export default function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "PLAYER",
    },
    validators: {
      onSubmit: authValidation.registerFormSchema,
    },
    onSubmit: async ({ value }) => {
      setSubmitMessage("");
      const credentials = authValidation.registerSchema.parse(value);

      if (onSubmit) {
        await onSubmit(credentials);
        return;
      }

      console.log("Register form data (password omitted):", {
        name: credentials.name,
        email: credentials.email,
        role: credentials.role,
      });
      setSubmitMessage(
        "Validated; the registration API is not connected yet.",
      );
    },
  });

  return (
    <section
      aria-labelledby="register-heading"
      className="mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-3 shadow-2xl shadow-black/30 backdrop-blur sm:p-4"
    >
      <div className="mb-3">
        <p className="mb-2 text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
          Join KickSlot
        </p>
        <h2
          id="register-heading"
          className="text-2xl font-bold tracking-tight text-white"
        >
          Create your account
        </h2>
        <p className="mt-1 text-xs leading-5 text-slate-400">
          Choose how you want to use KickSlot and get started.
        </p>
      </div>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void form.handleSubmit();
        }}
      >
        <FieldGroup className="gap-2">
          <form.Field name="name">
            {(field) => {
              const isInvalid = field.state.meta.errors.length > 0;

              return (
                <Field data-invalid={isInvalid} className="gap-2">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-medium text-slate-200"
                  >
                    Full name
                  </FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => {
                      setSubmitMessage("");
                      field.handleChange(event.target.value);
                    }}
                    aria-invalid={isInvalid}
                    aria-describedby={
                      isInvalid ? `${field.name}-error` : undefined
                    }
                    className="h-10 rounded-xl border-white/10 bg-slate-800/80 px-4 text-sm text-slate-100 shadow-none placeholder:text-slate-500 focus-visible:border-primary focus-visible:ring-primary/25"
                  />
                  {isInvalid && (
                    <FieldError
                      id={`${field.name}-error`}
                      errors={field.state.meta.errors}
                    />
                  )}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="email">
            {(field) => {
              const isInvalid = field.state.meta.errors.length > 0;

              return (
                <Field data-invalid={isInvalid} className="gap-2">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-medium text-slate-200"
                  >
                    Email address
                  </FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => {
                      setSubmitMessage("");
                      field.handleChange(event.target.value);
                    }}
                    aria-invalid={isInvalid}
                    aria-describedby={
                      isInvalid ? `${field.name}-error` : undefined
                    }
                    className="h-10 rounded-xl border-white/10 bg-slate-800/80 px-4 text-sm text-slate-100 shadow-none placeholder:text-slate-500 focus-visible:border-primary focus-visible:ring-primary/25"
                  />
                  {isInvalid && (
                    <FieldError
                      id={`${field.name}-error`}
                      errors={field.state.meta.errors}
                    />
                  )}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="role">
            {(field) => (
              <fieldset className="min-w-0">
                <legend className="mb-2 text-sm font-medium text-slate-200">
                  I am a...
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  {roles.map(({ value, label, description, icon: Icon }) => {
                    const isSelected = field.state.value === value;
                    const inputId = `register-role-${value.toLowerCase()}`;

                    return (
                      <label key={value} htmlFor={inputId} className="block">
                        <input
                          id={inputId}
                          type="radio"
                          name={field.name}
                          value={value}
                          checked={isSelected}
                          onBlur={field.handleBlur}
                          onChange={() => {
                            setSubmitMessage("");
                            field.handleChange(value);
                          }}
                          className="peer sr-only"
                        />
                        <span
                          className={cn(
                            "flex min-h-14 cursor-pointer flex-col justify-center rounded-xl border p-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary",
                            isSelected
                              ? "border-primary/70 bg-primary/10"
                              : "border-white/10 bg-slate-800/50 hover:border-white/20",
                          )}
                        >
                          <span className="flex items-center justify-between gap-2">
                            <span className="flex min-w-0 items-center gap-2">
                              <Icon
                                aria-hidden="true"
                                className={cn(
                                  "size-4 shrink-0",
                                  isSelected
                                    ? "text-primary"
                                    : "text-slate-400",
                                )}
                              />
                              <span className="truncate text-xs font-semibold text-slate-100">
                                {label}
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className={cn(
                                "flex size-4 shrink-0 items-center justify-center rounded-full border",
                                isSelected
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-slate-500 text-transparent",
                              )}
                            >
                              {isSelected && <Check size={10} strokeWidth={3} />}
                            </span>
                          </span>
                          <span className="mt-1 text-[10px] leading-3 text-slate-400">
                            {description}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                <FieldError
                  id="role-error"
                  errors={field.state.meta.errors}
                  className="mt-2"
                />
              </fieldset>
            )}
          </form.Field>

          <form.Field name="password">
            {(field) => {
              const isInvalid = field.state.meta.errors.length > 0;

              return (
                <Field data-invalid={isInvalid} className="gap-2">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-medium text-slate-200"
                  >
                    Password
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id={field.name}
                      name={field.name}
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      minLength={6}
                      maxLength={50}
                      required
                      placeholder="At least 6 characters"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) => {
                        setSubmitMessage("");
                        field.handleChange(event.target.value);
                      }}
                      aria-invalid={isInvalid}
                      aria-describedby={
                        isInvalid ? `${field.name}-error` : undefined
                      }
                      className="h-10 rounded-xl border-white/10 bg-slate-800/80 px-4 pr-12 text-sm text-slate-100 shadow-none placeholder:text-slate-500 focus-visible:border-primary focus-visible:ring-primary/25"
                    />
                    <button
                      type="button"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      aria-pressed={showPassword}
                      onClick={() => setShowPassword((visible) => !visible)}
                      className="absolute inset-y-0 right-3 flex items-center text-slate-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {showPassword ? (
                        <EyeOff aria-hidden="true" size={18} />
                      ) : (
                        <Eye aria-hidden="true" size={18} />
                      )}
                    </button>
                  </div>
                  {isInvalid && (
                    <FieldError
                      id={`${field.name}-error`}
                      errors={field.state.meta.errors}
                    />
                  )}
                </Field>
              );
            }}
          </form.Field>

          {submitMessage && (
            <p
              role="status"
              className="text-xs leading-4 text-slate-400"
            >
              {submitMessage}
            </p>
          )}

          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-10 w-full rounded-xl text-sm font-semibold shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle
                      aria-hidden="true"
                      className="animate-spin"
                      size={18}
                    />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
                    <ArrowRight aria-hidden="true" size={18} />
                  </>
                )}
              </Button>
            )}
          </form.Subscribe>
        </FieldGroup>
      </form>

      <p className="mt-2 text-center text-xs text-slate-400">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary underline-offset-4 transition-colors hover:text-primary/80 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </section>
  );
}