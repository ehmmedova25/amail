"use client";

import { useState } from "react";
import { Formik, Form, useField } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import NavbarAfterLogin from "@/components/NavbarAfterLogin";
import Footer from "@/components/Footer";
import BackgroundRotator from "@/components/BackgroundRotator";
import AuthCard from "@/components/AuthCard";
import TextField from "@/components/form/TextField";
import Button from "@/components/Button";
import { useFetch } from "@/lib/hooks/useFetch";
import { getCurrentUser } from "@/lib/api/auth";

const validationSchema = Yup.object({
  firstName: Yup.string().trim().required("Adınızı daxil edin."),
  email: Yup.string().trim().email("Düzgün e-poçt ünvanı daxil edin.").required("E-poçt ünvanınızı daxil edin."),
  subject: Yup.string().trim().required("Mövzunu daxil edin."),
  message: Yup.string().trim().required("Mesajınızı yazın."),
});

export default function DestekPage() {
  const { data: user } = useFetch(getCurrentUser, []);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-gradient-to-b from-[#F2F7FD] to-[#EDFFF0] from-48% to-100%">
      <NavbarAfterLogin />

      <div className="pointer-events-none absolute inset-x-0 top-[76px] bottom-0 overflow-hidden">
        <BackgroundRotator wrapperClassName="absolute inset-0" imageClassName="object-cover object-center" />
      </div>

      <div className="pointer-events-none absolute inset-0 mx-auto hidden w-full max-w-[1440px] xl:block">
        <div className="absolute bottom-0 right-[-70px] h-[430px] w-[352px] overflow-hidden">
          <Image src="/images/auth-mascot.png" alt="" width={352} height={586} className="absolute top-0 h-auto w-[352px]" />
        </div>
      </div>

      <main className="relative grid flex-1 place-items-center overflow-y-auto px-4 py-4">
        <div className="mx-auto flex w-full max-w-[1440px] justify-start xl:pl-[40px]">
          <AuthCard
            compact
            maxWidth={680}
            title="Dəstək Komandası ilə Əlaqə"
            description="Hər hansı bir probleminiz və ya sualınız var? Bizə yazın, mütəxəssislərimiz sizə ən qısa zamanda kömək edəcəklər."
          >
            {submitted ? (
              <p className="font-open-sans text-base text-brand-green-accent">
                Mesajınız göndərildi. Ən qısa zamanda sizinlə əlaqə saxlayacağıq.
              </p>
            ) : (
              <Formik
                initialValues={{
                  firstName: user ? `${user.firstName} ${user.lastName}` : "",
                  email: user?.email ?? "",
                  subject: "",
                  message: "",
                }}
                enableReinitialize
                validationSchema={validationSchema}
                onSubmit={(_values, { setSubmitting, resetForm }) => {
                  setSubmitting(false);
                  setSubmitted(true);
                  resetForm();
                }}
              >
                {({ isSubmitting }) => (
                  <Form className="flex w-full flex-col items-end gap-3">
                    <div className="flex w-full flex-col gap-3 sm:flex-row">
                      <TextField name="firstName" label="Ad" placeholder="Leyla" />
                      <TextField name="email" label="Amail ünvanı" placeholder="istifadeci@amail.az" />
                    </div>
                    <TextField name="subject" label="Mövzu" placeholder="Mesajınızın mövzusu" />
                    <MessageField />
                    <Button type="submit" variant="filled" disabled={isSubmitting}>
                      {isSubmitting ? "Göndərilir..." : "Göndər"}
                    </Button>
                  </Form>
                )}
              </Formik>
            )}
          </AuthCard>
        </div>
      </main>
      <Footer variant="auth" />
    </div>
  );
}

function MessageField() {
  const [field, meta] = useField("message");
  const hasError = meta.touched && !!meta.error;

  return (
    <label className="flex w-full flex-col gap-2">
      <span className="font-poppins text-base font-medium text-text-primary">Mesaj</span>
      <textarea
        {...field}
        placeholder="Probleminizi burada təsvir edin..."
        rows={2}
        className={`min-h-[56px] w-full resize-none rounded-xl border px-4 py-[15px] font-open-sans text-base text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 ${
          hasError ? "border-error focus:ring-error" : "border-text-muted focus:ring-brand-green"
        }`}
      />
      {hasError && <p className="font-open-sans text-sm text-error">{meta.error}</p>}
    </label>
  );
}
