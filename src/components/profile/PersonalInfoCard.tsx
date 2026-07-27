"use client";

import { useRef, useState } from "react";
import { Formik, Form, useField } from "formik";
import * as Yup from "yup";
import { PencilIcon } from "../icons";
import { useFetch } from "@/lib/hooks/useFetch";
import { getCurrentUser, updateCurrentUser, uploadAvatar } from "@/lib/api/auth";

const validationSchema = Yup.object({
  firstName: Yup.string().required("Adı daxil edin."),
  lastName: Yup.string().required("Soyadı daxil edin."),
  phone: Yup.string().required("Telefon nömrəsini daxil edin."),
  birthDate: Yup.string().required("Təvəllüd tarixini daxil edin."),
});

function TextField({ name, label, placeholder }: { name: string; label: string; placeholder: string }) {
  const [field, meta] = useField(name);
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="font-poppins text-sm font-medium text-text-primary">
        {label}
      </label>
      <input
        id={name}
        {...field}
        placeholder={placeholder}
        className={`h-[46px] w-full rounded-xl border px-4 font-open-sans text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 ${
          meta.touched && meta.error ? "border-error focus:ring-error" : "border-text-muted focus:ring-brand-green"
        }`}
      />
      {meta.touched && meta.error && (
        <span className="font-open-sans text-xs text-error">{meta.error}</span>
      )}
    </div>
  );
}

function ReadOnlyField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-poppins text-sm font-medium text-text-primary">{label}</span>
      <div className="flex h-[46px] w-full items-center rounded-xl border border-text-muted px-4">
        <span className="font-open-sans text-sm text-text-muted">{value}</span>
      </div>
    </div>
  );
}

export default function PersonalInfoCard() {
  const { data: user, loading, error, setData } = useFetch(getCurrentUser, []);
  const [editing, setEditing] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  async function handleAvatarChange(file: File | undefined) {
    if (!file || !user) return;
    setUploadingAvatar(true);
    try {
      const { avatarUrl } = await uploadAvatar(file);
      setData({ ...user, avatarUrl });
    } finally {
      setUploadingAvatar(false);
    }
  }

  return (
    <div className="relative w-full rounded-2xl border border-[rgba(36,143,52,0.2)] bg-white p-5 lg:p-[28px_32px]">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-poppins text-base font-medium text-text-primary">Fərdi məlumatlar</h2>
        {user && !editing && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="font-poppins text-base font-medium text-brand-green"
          >
            Redaktə et
          </button>
        )}
      </div>

      {loading && <p className="font-open-sans text-text-secondary">Yüklənir...</p>}
      {error && !loading && (
        <p className="font-open-sans text-error">Məlumatlar yüklənə bilmədi.</p>
      )}

      {user && (
        <div className="flex flex-wrap items-start gap-8">
          <div className="relative h-[136px] w-[136px] shrink-0">
            <div className="h-full w-full overflow-hidden rounded-full bg-section-bg">
              {user.avatarUrl && (
                // eslint-disable-next-line @next/next/no-img-element -- must support blob: object URLs from local file previews, which next/image cannot render
                <img src={user.avatarUrl} alt="" className="h-full w-full object-cover" />
              )}
            </div>
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              disabled={uploadingAvatar}
              aria-label="Profil şəklini dəyiş"
              className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-brand-green text-white disabled:opacity-60"
            >
              <PencilIcon className="h-4 w-4" />
            </button>
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                handleAvatarChange(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </div>

          {editing ? (
            <Formik
              initialValues={{
                firstName: user.firstName,
                lastName: user.lastName,
                phone: user.phone,
                birthDate: user.birthDate,
              }}
              validationSchema={validationSchema}
              onSubmit={async (values, { setSubmitting }) => {
                try {
                  const updated = await updateCurrentUser(values);
                  setData(updated);
                  setEditing(false);
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {({ isSubmitting }) => (
                <Form className="flex min-w-0 flex-1 flex-col gap-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <TextField name="firstName" label="Ad" placeholder="Ad" />
                    <TextField name="lastName" label="Soyad" placeholder="Soyad" />
                    <TextField name="phone" label="Telefon nömrəsi" placeholder="Telefon nömrəsi" />
                    <TextField name="birthDate" label="Təvəllüd" placeholder="Təvəllüd" />
                  </div>
                  <ReadOnlyField label="Amail ünvanı" value={`${user.username}@amail.az`} />
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex h-10 items-center justify-center rounded-[10px] bg-brand-green px-5 font-poppins text-sm font-medium text-white disabled:opacity-50"
                    >
                      {isSubmitting ? "Yadda saxlanılır..." : "Yadda saxla"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="flex h-10 items-center justify-center rounded-[10px] border border-brand-green px-5 font-poppins text-sm font-medium text-brand-green"
                    >
                      Ləğv et
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          ) : (
            <div className="flex min-w-0 flex-1 flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <ReadOnlyField label="Ad" value={user.firstName} />
                <ReadOnlyField label="Soyad" value={user.lastName} />
                <ReadOnlyField label="Telefon nömrəsi" value={user.phone} />
                <ReadOnlyField label="Təvəllüd" value={user.birthDate} />
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-poppins text-sm font-medium text-text-primary">Amail ünvanı</span>
                <div className="flex h-[46px] w-full max-w-[445px] items-stretch overflow-hidden rounded-xl border border-text-muted">
                  <span className="flex flex-1 items-center px-4 font-open-sans text-sm text-text-muted">
                    {user.username}
                  </span>
                  <span className="flex shrink-0 items-center bg-brand-green-badge px-4 font-open-sans text-sm font-semibold text-brand-green">
                    @amail.az
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
