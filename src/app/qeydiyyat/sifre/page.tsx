"use client";

import { useRouter } from "next/navigation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthCard from "@/components/AuthCard";
import PasswordField from "@/components/form/PasswordField";
import Button from "@/components/Button";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { useRegistration } from "@/lib/registration/RegistrationContext";

const PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

const validationSchema = Yup.object({
  password: Yup.string()
    .matches(
      PASSWORD_PATTERN,
      "Şifrə ən azı 8 simvol, bir böyük hərf, bir kiçik hərf, bir rəqəm və bir xüsusi simvol içərməlidir."
    )
    .required("Şifrənizi daxil edin."),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Şifrələr uyğun gəlmir.")
    .required("Şifrənin təsdiqini daxil edin."),
});

export default function SifreStep() {
  const router = useRouter();
  const { data, updateData } = useRegistration();

  return (
    <AuthCard
      step={4}
      sideBySide
      title="Güclü şifrə təyin edin"
      description="Hesabınızın tam təhlükəsizliyi üçün hərflər, rəqəmlər və simvolların qarışığından ibarət şifrə yaradın."
    >
      <Formik
        initialValues={{
          password: data.password,
          confirmPassword: data.confirmPassword,
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          updateData(values);
          router.push("/qeydiyyat/nomre");
        }}
      >
        <Form className="flex w-full flex-col gap-4">
          <PasswordField name="password" label="Şifrə" placeholder="Şifrə" autoComplete="new-password" />
          <PasswordField
            name="confirmPassword"
            label="Şifrənin təsdiqi"
            placeholder="Şifrənin təsdiqi"
            autoComplete="new-password"
          />

          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              leftIcon={<ArrowLeftIcon />}
              onClick={() => router.push("/qeydiyyat/istifadeci-adi")}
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
