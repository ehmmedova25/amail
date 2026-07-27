"use client";

import { useRouter } from "next/navigation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import AuthCard from "@/components/AuthCard";
import PhoneField from "@/components/form/PhoneField";
import Button from "@/components/Button";
import { ArrowLeftIcon } from "@/components/icons";
import { useRegistration } from "@/lib/registration/RegistrationContext";
import { sendRegisterOtp } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";

const AZ_MOBILE_PATTERN = /^\d{2} \d{3} \d{2} \d{2}$/;

const validationSchema = Yup.object({
  phone: Yup.string()
    .matches(AZ_MOBILE_PATTERN, "Mobil nömrə formatı yanlışdır.")
    .required("Mobil nömrənizi daxil edin."),
});

export default function NomreStep() {
  const router = useRouter();
  const { data, updateData } = useRegistration();
  const [formError, setFormError] = useState<string | null>(null);

  return (
    <AuthCard
      step={5}
      sideBySide
      title="Hesabınızı qoruyun"
      description="Şifrənizi unutduqda bərpa edə bilmək və iki-faktorlu təhlükəsizliyi aktivləşdirmək üçün mobil nömrənizi daxil edin."
    >
      <Formik
        initialValues={{ phone: data.phone }}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting }) => {
          setFormError(null);
          try {
            await sendRegisterOtp(`+994${values.phone.replace(/\s/g, "")}`);
            updateData(values);
            router.push("/qeydiyyat/tesdiq");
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

            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                leftIcon={<ArrowLeftIcon />}
                onClick={() => router.push("/qeydiyyat/sifre")}
              >
                Geriyə qayıt
              </Button>
              <Button type="submit" variant="filled" disabled={isSubmitting}>
                {isSubmitting ? "Göndərilir..." : "Kod göndər"}
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </AuthCard>
  );
}
