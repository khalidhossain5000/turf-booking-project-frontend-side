"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Eye,
  EyeOff,
  LoaderCircle,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useForm } from "@tanstack/react-form";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authValidation } from "@/validation/auth.validation";
import { useLogin } from "@/hooks";
import { toast } from "sonner";
import GoogleLoginComponet from "./google.login";
import type { TUserRole } from "@/types";

const quickLoginOptions = [
  { role: "PLAYER", label: "Player", icon: UserRound },
  { role: "OWNER", label: "Owner", icon: Building2 },
  { role: "ADMIN", label: "Admin", icon: ShieldCheck },
] as const;

const quickLoginAccounts: Record<
  TUserRole,
  { email: string | undefined; password: string | undefined }
> = {
  PLAYER: {
    email: process.env.NEXT_PUBLIC_TURF_PLAYER_EMAIL,
    password: process.env.NEXT_PUBLIC_TURF_PLAYER_PASS,
  },
  OWNER: {
    email: process.env.NEXT_PUBLIC_TURF_OWNER_EMAIL,
    password: process.env.NEXT_PUBLIC_TURF_OWNER_PASS,
  },
  ADMIN: {
    email: process.env.NEXT_PUBLIC_TURF_ADMIN_EMAIL,
    password: process.env.NEXT_PUBLIC_TURF_ADMIN_PASS,
  },
};

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [quickLoginRole, setQuickLoginRole] = useState<TUserRole | null>(null);
  const { mutate: login, isPending } = useLogin();
  const router = useRouter();
  const queryClient = useQueryClient();
  const isBusy = isPending || quickLoginRole !== null;

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: authValidation.loginSchema,
    },
    onSubmit: ({ value }) => submitLogin(value),
  });

  const submitLogin = (
    credentials: { email: string; password: string },
    quickLoginRole?: TUserRole,
  ) => {
    login(credentials, {
      onSuccess: async (res) => {
        toast.success(
          quickLoginRole
            ? `Signed in as ${quickLoginRole.toLowerCase()}.`
            : res.message || "User login successful",
        );
        if (quickLoginRole) {
          await queryClient.invalidateQueries({ queryKey: ["user"] });
          router.replace("/dashboard");
          setQuickLoginRole(null);
        }
      },
      onError: (error) => {
        const loginError = error as {
          data?: { message?: string };
          message?: string;
        };
        toast.error(
          loginError.data?.message ||
            loginError.message ||
            "Login failed. Please try again.",
        );
        if (quickLoginRole) {
          setQuickLoginRole(null);
        }
      },
    });
  };

  function handleQuickLogin(role: TUserRole) {
    const credentials = quickLoginAccounts[role];

    if (!credentials.email || !credentials.password) {
      toast.error("Quick login credentials are not configured for this role.");
      return;
    }

    setQuickLoginRole(role);
    submitLogin(
      { email: credentials.email, password: credentials.password },
      role,
    );
  }

  return (
    <section
      aria-labelledby="login-heading"
      className="mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-3 shadow-2xl shadow-black/30 backdrop-blur sm:p-5"
    >
      <div className="mb-6">
        <p className="mb-2 text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
          Welcome back
        </p>
        <h2
          id="login-heading"
          className="text-2xl font-bold tracking-tight text-white"
        >
          Sign in to KickSlot
        </h2>
        <p className="mt-1 text-xs leading-5 text-slate-400">
          Get back to finding your next game.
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
        <FieldGroup className="gap-4">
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
                      field.handleChange(event.target.value);
                    }}
                    aria-invalid={isInvalid}
                    aria-describedby={isInvalid ? `${field.name}-error` : undefined}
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
                      autoComplete="current-password"
                      required
                      placeholder="Enter your password"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) => {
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
                      aria-label={showPassword ? "Hide password" : "Show password"}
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

          <Button
            type="submit"
            disabled={isBusy}
            className="min-h-12 w-full cursor-pointer rounded-xl font-semibold shadow-sm transition-transform hover:-translate-y-0.5"
          >
            {isPending && (
              <LoaderCircle
                aria-hidden="true"
                className="animate-spin"
                size={18}
              />
            )}
            {isPending ? "Signing in..." : "Sign in"}
          </Button>

        </FieldGroup>
      </form>

      <div className="my-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-200">Quick sign in</p>
          <span className="text-[10px] text-slate-500">Test accounts</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {quickLoginOptions.map(({ role, label, icon: Icon }) => (
            <Button
              key={role}
              type="button"
              variant="outline"
              disabled={
                isBusy ||
                !quickLoginAccounts[role].email ||
                !quickLoginAccounts[role].password
              }
              onClick={() => handleQuickLogin(role)}
              className="h-14 min-w-0 flex-col gap-1 rounded-xl border-white/10 bg-slate-950/30 px-2 text-[11px] text-slate-300 hover:bg-white/[0.06] hover:text-white"
            >
              {quickLoginRole === role ? (
                <LoaderCircle
                  aria-hidden="true"
                  className="size-4 animate-spin"
                />
              ) : (
                <Icon aria-hidden="true" size={16} />
              )}
              <span className="truncate">{label}</span>
            </Button>
          ))}
        </div>
      </div>

      <div className="my-3 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-[10px] text-slate-400">OR CONTINUE WITH</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <div className="flex justify-center">
        <GoogleLoginComponet />
      </div>
      <p className="mt-4 text-center text-xs text-slate-400">
        New to KickSlot?{" "}
        <Link
          href="/register"
          className="font-semibold text-primary underline-offset-4 transition-colors hover:text-primary/80 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </section>
  );
}