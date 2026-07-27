"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthCard from "@/components/AuthCard";
import OtpField from "@/components/form/OtpField";
import Button from "@/components/Button";
import { usePasswordReset } from "@/lib/registration/PasswordResetContext";
import { sendPasswordResetOtp, verifyPasswordResetOtp } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import { useCountdown } from "@/lib/hooks/useCountdown";

const RESEND_SECONDS = 119;

const validationSchema = Yup.object({
  code: Yup.string()
    .matches(/^\d{6}$/, "Kodu tam daxil edin.")
    .required("Kodu daxil edin."),
});

export default function SifreBerpaOtpPage() {
  const router = useRouter();
  const { phone, setResetToken } = usePasswordReset();
  const { formatted, isExpired, restart } = useCountdown(RESEND_SECONDS);

  useEffect(() => {
    if (!phone) {
      router.replace("/sifre-berpa");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fullPhone = `+994${phone.replace(/\s/g, "")}`;
  const maskedPhone = phone ? `+994 (${phone.slice(0, 2)}) ${phone.slice(3)}` : "";

  async function handleResend() {
    try {
      await sendPasswordResetOtp(fullPhone);
      restart(RESEND_SECONDS);
    } catch {
      // resend failure is surfaced via the disabled/re-enabled button state only
    }
  }

  return (
    <AuthCard
      title="Təsdiq kodunu daxil edin"
      description={
        <>
          <span className="font-semibold text-text-primary">{maskedPhone}</span>{" "}
          nömrəsinə şifrə bərpası üçün 6 rəqəmli kod göndərildi.
        </>
      }
    >
      <Formik
        initialValues={{ code: "" }}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting, setFieldError, setFieldTouched }) => {
          try {
            const { resetToken } = await verifyPasswordResetOtp(fullPhone, values.code);
            setResetToken(resetToken);
            router.push("/sifre-berpa/yeni-sifre");
          } catch (err) {
            setFieldTouched("code", true, false);
            setFieldError(
              "code",
              err instanceof ApiError
                ? err.message
                : "Daxil etdiyiniz kod yanlışdır."
            );
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="flex w-full flex-col items-end gap-4">
            <OtpField name="code" />

            <p className="w-full font-open-sans text-sm text-text-secondary">
              Kodu almadınız?{" "}
              {isExpired ? (
                <button
                  type="button"
                  onClick={handleResend}
                  className="font-semibold text-brand-green"
                >
                  Yenidən göndər
                </button>
              ) : (
                <>
                  <span className="font-semibold text-text-primary">{formatted}</span>{" "}
                  saniyə sonra yenidən göndər
                </>
              )}
            </p>

            <Button type="submit" variant="filled" disabled={isSubmitting}>
              {isSubmitting ? "Yoxlanılır..." : "Təsdiqlə"}
            </Button>
          </Form>
        )}
      </Formik>
    </AuthCard>
  );
}
