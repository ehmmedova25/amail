"use client";

import { useRouter } from "next/navigation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthCard from "@/components/AuthCard";
import TextField from "@/components/form/TextField";
import Button from "@/components/Button";
import { ArrowRightIcon } from "@/components/icons";
import { useRegistration } from "@/lib/registration/RegistrationContext";

const validationSchema = Yup.object({
  firstName: Yup.string().trim().required("Adınızı daxil edin."),
  lastName: Yup.string().trim().required("Soyadınızı daxil edin."),
});

export default function AdSoyadStep() {
  const router = useRouter();
  const { data, updateData } = useRegistration();

  return (
    <AuthCard
      step={1}
      sideBySide
      title="Amail ailəsinə xoş gəldiniz!"
      description="Qeydiyyatdan keçmək və milli e-poçt platformasından yararlanmaq üçün ad və soyadınızı daxil edin."
    >
      <Formik
        initialValues={{ firstName: data.firstName, lastName: data.lastName }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          updateData(values);
          router.push("/qeydiyyat/melumat");
        }}
      >
        <Form className="flex w-full flex-col items-end gap-4">
          <TextField name="firstName" label="Ad" placeholder="Ad" />
          <TextField name="lastName" label="Soyad" placeholder="Soyad" />
          <Button type="submit" variant="filled" rightIcon={<ArrowRightIcon />}>
            Növbəti
          </Button>
        </Form>
      </Formik>
    </AuthCard>
  );
}
