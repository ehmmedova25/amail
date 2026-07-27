"use client";

import { useRouter } from "next/navigation";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import AuthCard from "@/components/AuthCard";
import TextField from "@/components/form/TextField";
import SelectField from "@/components/form/SelectField";
import Button from "@/components/Button";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { useRegistration } from "@/lib/registration/RegistrationContext";

const MONTHS = [
  { value: "1", label: "Yanvar" },
  { value: "2", label: "Fevral" },
  { value: "3", label: "Mart" },
  { value: "4", label: "Aprel" },
  { value: "5", label: "May" },
  { value: "6", label: "İyun" },
  { value: "7", label: "İyul" },
  { value: "8", label: "Avqust" },
  { value: "9", label: "Sentyabr" },
  { value: "10", label: "Oktyabr" },
  { value: "11", label: "Noyabr" },
  { value: "12", label: "Dekabr" },
];

const GENDERS = [
  { value: "male", label: "Kişi" },
  { value: "female", label: "Qadın" },
];

const MIN_AGE = 13;
const currentYear = new Date().getFullYear();

const validationSchema = Yup.object({
  dobDay: Yup.number()
    .typeError("Günü daxil edin.")
    .min(1, "Gün 1-31 arasında olmalıdır.")
    .max(31, "Gün 1-31 arasında olmalıdır.")
    .required("Günü daxil edin."),
  dobMonth: Yup.string().required("Ayı seçin."),
  dobYear: Yup.number()
    .typeError("İli daxil edin.")
    .min(currentYear - 120, "İl düzgün deyil.")
    .max(currentYear, "İl düzgün deyil.")
    .required("İli daxil edin."),
  gender: Yup.string().required("Cinsiyyəti seçin."),
}).test("valid-date", "Doğum tarixi düzgün deyil.", function (values) {
  const { dobDay, dobMonth, dobYear } = values;
  if (!dobDay || !dobMonth || !dobYear) return true;
  const date = new Date(Number(dobYear), Number(dobMonth) - 1, Number(dobDay));
  const isValidCalendarDate =
    date.getFullYear() === Number(dobYear) &&
    date.getMonth() === Number(dobMonth) - 1 &&
    date.getDate() === Number(dobDay);
  if (!isValidCalendarDate) {
    return this.createError({ path: "dobDay", message: "Doğum tarixi düzgün deyil." });
  }
  const age = (Date.now() - date.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
  if (age < MIN_AGE) {
    return this.createError({
      path: "dobDay",
      message: `Qeydiyyat üçün minimum yaş ${MIN_AGE} olmalıdır.`,
    });
  }
  return true;
});

export default function MelumatStep() {
  const router = useRouter();
  const { data, updateData } = useRegistration();

  return (
    <AuthCard
      step={2}
      sideBySide
      title="Əsas Məlumatlar"
      description="Hesabınızı fərdiləşdirmək və təhlükəsizliyini təmin etmək üçün doğum tarixinizi və cinsiyyətinizi qeyd edin."
    >
      <Formik
        initialValues={{
          dobDay: data.dobDay,
          dobMonth: data.dobMonth,
          dobYear: data.dobYear,
          gender: data.gender,
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          updateData(values);
          router.push("/qeydiyyat/istifadeci-adi");
        }}
      >
        <Form className="flex w-full flex-col gap-4">
          <div className="grid grid-cols-3 gap-4">
            <TextField name="dobDay" label="Gün" placeholder="Gün" inputMode="numeric" />
            <SelectField name="dobMonth" label="Ay" options={MONTHS} placeholder="Ay" />
            <TextField name="dobYear" label="İl" placeholder="İl" inputMode="numeric" />
          </div>
          <SelectField name="gender" label="Cinsiyyət" options={GENDERS} placeholder="Cinsiyyət" />

          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              leftIcon={<ArrowLeftIcon />}
              onClick={() => router.push("/qeydiyyat/ad-soyad")}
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
