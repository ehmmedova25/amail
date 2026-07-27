"use client";

import { useRouter } from "next/navigation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import AuthCard from "@/components/AuthCard";
import PhoneField from "@/components/form/PhoneField";
import Button from "@/components/Button";
import { usePasswordReset } from "@/lib/registration/PasswordResetContext";
import { sendPasswordResetOtp } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";

const AZ_MOBILE_PATTERN = /^\d{2} \d{3} \d{2} \d{2}$/;

const validationSchema = Yup.object({
  phone: Yup.string()
    .matches(AZ_MOBILE_PATTERN, "Mobil nömrə formatı yanlışdır.")
    .required("Mobil nömrənizi daxil edin."),
});

export default function SifreBerpaPage() {
  const router = useRouter();
  const { setPhone } = usePasswordReset();
  const [formError, setFormError] = useState<string | null>(null);

  return (
    <AuthCard
      title="Şifrənin bərpası"
      description="Hesabınızı bərpa etmək üçün qeydiyyatdan keçdiyiniz mobil nömrənizi daxil edin."
    >
      <Formik
        initialValues={{ phone: "" }}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting }) => {
          setFormError(null);
          try {
            const fullPhone = `+994${values.phone.replace(/\s/g, "")}`;
            await sendPasswordResetOtp(fullPhone);
            setPhone(values.phone);
            router.push("/sifre-berpa/otp");
          } catch (err) {
            setFormError(
              err instanceof ApiError
                ? err.message
                : "Kod göndərilə bilmədi. Yenidən cəhd edin."
            );
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="flex w-full flex-col gap-4">
            <PhoneField name="phone" label="Telefon nömrəsi" />

            {formError && (
              <p className="font-open-sans text-sm text-error">{formError}</p>
            )}

            <Button type="submit" variant="filled" disabled={isSubmitting}>
              {isSubmitting ? "Göndərilir..." : "Kod göndər"}
            </Button>
          </Form>
        )}
      </Formik>
    </AuthCard>
  );
}
