"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthCard from "@/components/AuthCard";
import PasswordField from "@/components/form/PasswordField";
import Button from "@/components/Button";
import { usePasswordReset } from "@/lib/registration/PasswordResetContext";
import { resetPassword } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";

const PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

const validationSchema = Yup.object({
  password: Yup.string()
    .matches(
      PASSWORD_PATTERN,
      "Şifrə ən azı 8 simvol, bir böyük hərf, bir kiçik hərf, bir rəqəm və bir xüsusi simvol içərməlidir."
    )
    .required("Yeni şifrənizi daxil edin."),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Şifrələr uyğun gəlmir.")
    .required("Şifrənin təkrarını daxil edin."),
});

export default function YeniSifrePage() {
  const router = useRouter();
  const { resetToken, reset } = usePasswordReset();
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!resetToken) {
      router.replace("/sifre-berpa");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthCard
      title="Yeni şifrə təyin edin"
      description="Hesabınızın təhlükəsizliyi üçün hərflər, rəqəmlər və simvolların qarışığından ibarət yeni güclü şifrə yaradın."
    >
      <Formik
        initialValues={{ password: "", confirmPassword: "" }}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting }) => {
          setFormError(null);
          try {
            await resetPassword(resetToken, values.password);
            reset();
            router.push("/giris");
          } catch (err) {
            setFormError(
              err instanceof ApiError
                ? err.message
                : "Şifrə yenilənə bilmədi. Yenidən cəhd edin."
            );
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="flex w-full flex-col gap-4">
            <PasswordField
              name="password"
              label="Yeni şifrə"
              placeholder="Yeni şifrə"
              autoComplete="new-password"
            />
            <PasswordField
              name="confirmPassword"
              label="Yeni şifrənin təkrarı"
              placeholder="Yeni şifrənin təkrarı"
              autoComplete="new-password"
            />

            {formError && (
              <p className="font-open-sans text-sm text-error">{formError}</p>
            )}

            <Button type="submit" variant="filled" fullWidth disabled={isSubmitting}>
              {isSubmitting ? "Yenilənir..." : "Şifrəni yenilə"}
            </Button>
          </Form>
        )}
      </Formik>
    </AuthCard>
  );
}
