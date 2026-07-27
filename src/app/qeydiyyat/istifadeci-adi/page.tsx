"use client";

import { useRouter } from "next/navigation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthCard from "@/components/AuthCard";
import UsernameField from "@/components/form/UsernameField";
import Button from "@/components/Button";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { useRegistration } from "@/lib/registration/RegistrationContext";

const USERNAME_PATTERN = /^[a-z0-9](?:[a-z0-9._]{1,28}[a-z0-9])?$/;

const validationSchema = Yup.object({
  username: Yup.string()
    .trim()
    .lowercase()
    .min(3, "İstifadəçi adı ən azı 3 simvol olmalıdır.")
    .max(30, "İstifadəçi adı 30 simvoldan çox ola bilməz.")
    .matches(
      USERNAME_PATTERN,
      "Yalnız kiçik hərflər, rəqəmlər, nöqtə və alt xətdən istifadə edin."
    )
    .required("İstifadəçi adını daxil edin."),
});

export default function IstifadeciAdiStep() {
  const router = useRouter();
  const { data, updateData } = useRegistration();

  return (
    <AuthCard
      step={3}
      sideBySide
      title="E-poçt ünvanınızı seçin"
      description="Özünüzə uyğun, unikal bir istifadəçi adı müəyyən edin. Bu, sizin yeni e-poçt ünvanınız olacaq."
    >
      <Formik
        initialValues={{ username: data.username }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          updateData(values);
          router.push("/qeydiyyat/sifre");
        }}
      >
        <Form className="flex w-full flex-col gap-4">
          <UsernameField name="username" label="İstifadəçi adı" placeholder="İstifadəçi adı" />

          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              leftIcon={<ArrowLeftIcon />}
              onClick={() => router.push("/qeydiyyat/melumat")}
            >
              Geriyə qayıt
            </Button>
            <Button type="submit" variant="filled" rightIcon={<ArrowRightIcon />}>
              Növbəti
            </Button>
          </div>
        </Form>
      </Formik>
    </AuthCard>
  );
}
