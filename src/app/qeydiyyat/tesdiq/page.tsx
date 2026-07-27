"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthCard from "@/components/AuthCard";
import OtpField from "@/components/form/OtpField";
import Button from "@/components/Button";
import { useRegistration } from "@/lib/registration/RegistrationContext";
import { sendRegisterOtp, verifyRegisterOtp } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import { useCountdown } from "@/lib/hooks/useCountdown";

const RESEND_SECONDS = 119;

const validationSchema = Yup.object({
  code: Yup.string()
    .matches(/^\d{6}$/, "Kodu tam daxil edin.")
    .required("Kodu daxil edin."),
});

function toIsoBirthDate(day: string, month: string, year: string) {
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

export default function TesdiqStep() {
  const router = useRouter();
  const { data, reset } = useRegistration();
  const { formatted, isExpired, restart } = useCountdown(RESEND_SECONDS);

  useEffect(() => {
    if (!data.phone) {
      router.replace("/qeydiyyat/nomre");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const maskedPhone = data.phone
    ? `+994 (${data.phone.slice(0, 2)}) ${data.phone.slice(3)}`
    : "";

  async function handleResend() {
    try {
      await sendRegisterOtp(`+994${data.phone.replace(/\s/g, "")}`);
      restart(RESEND_SECONDS);
    } catch {
      // resend failure is surfaced via the disabled/re-enabled button state only
    }
  }

  return (
    <AuthCard
      step={6}
      sideBySide
      title="Təsdiq kodunu daxil edin"
      description={
        <>
          <span className="font-semibold text-text-primary">{maskedPhone}</span>{" "}
          nömrəsinə 6 rəqəmli təsdiq kodu göndərildi. Zəhmət olmasa, kodu daxil
          edin.
        </>
      }
    >
      <Formik
        initialValues={{ code: "" }}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting, setFieldError, setFieldTouched }) => {
          try {
            await verifyRegisterOtp({
              firstName: data.firstName,
              lastName: data.lastName,
              birthDate: toIsoBirthDate(data.dobDay, data.dobMonth, data.dobYear),
              gender: data.gender,
              username: `${data.username}@amail.az`,
              password: data.password,
              phone: `+994${data.phone.replace(/\s/g, "")}`,
              code: values.code,
            });
            reset();
            router.push("/giris");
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
              {isSubmitting ? "Yoxlanılır..." : "Qeydiyyatı tamamla"}
            </Button>
          </Form>
        )}
      </Formik>
    </AuthCard>
  );
}
