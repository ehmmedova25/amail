"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import AuthPageShell from "@/components/AuthPageShell";
import AuthCard from "@/components/AuthCard";
import UsernameField from "@/components/form/UsernameField";
import PasswordField from "@/components/form/PasswordField";
import Checkbox from "@/components/form/Checkbox";
import Button from "@/components/Button";
import { login } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";

const validationSchema = Yup.object({
  username: Yup.string()
    .trim()
    .min(3, "İstifadəçi adı ən azı 3 simvol olmalıdır.")
    .required("İstifadəçi adını daxil edin."),
  password: Yup.string().required("Şifrənizi daxil edin."),
  rememberMe: Yup.boolean(),
});

export default function LoginPage() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);

  return (
    <AuthPageShell>
      <AuthCard
        title="Amail ailəsinə xoş gəldiniz!"
        description="Davam etmək üçün Amail istifadəçi adınızı və şifrənizi daxil edin."
        sideBySide
      >
        <Formik
          initialValues={{ username: "", password: "", rememberMe: false }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setFormError(null);
            try {
              await login({
                username: values.username.trim(),
                password: values.password,
                rememberMe: values.rememberMe,
              });
              router.push("/");
            } catch (err) {
              setFormError(
                err instanceof ApiError
                  ? err.message
                  : "İstifadəçi adı və ya şifrə yanlışdır."
              );
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="flex w-full flex-col gap-4">
              <UsernameField
                name="username"
                label="İstifadəçi adı"
                placeholder="İstifadəçi adı"
                autoComplete="username"
              />
              <PasswordField
                name="password"
                label="Şifrə"
                placeholder="Şifrə"
                autoComplete="current-password"
              />

              <div className="flex items-center justify-between">
                <Checkbox name="rememberMe" label="Məni yadda saxla" />
                <Link
                  href="/sifre-berpa"
                  className="font-open-sans text-xs font-semibold text-brand-green"
                >
                  Parolunuzu unutmusunuz?
                </Link>
              </div>

              {formError && (
                <p className="font-open-sans text-sm text-error">{formError}</p>
              )}

              <Button
                type="submit"
                variant="filled"
                disabled={isSubmitting}
                className="mt-3 self-end"
              >
                {isSubmitting ? "Yoxlanılır..." : "Daxil ol"}
              </Button>
            </Form>
          )}
        </Formik>
      </AuthCard>
    </AuthPageShell>
  );
}
