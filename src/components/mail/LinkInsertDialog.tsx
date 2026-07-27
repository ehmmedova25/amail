"use client";

import { Formik, Form, useField, useFormikContext } from "formik";
import * as Yup from "yup";

function LinkField({ name, placeholder }: { name: string; placeholder: string }) {
  const [field, meta] = useField(name);
  return (
    <div className="flex flex-col gap-1">
      <input
        {...field}
        placeholder={placeholder}
        className={`h-[42px] w-[224px] rounded-xl border bg-white px-3 font-open-sans text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 ${
          meta.touched && meta.error ? "border-error focus:ring-error" : "border-text-muted focus:ring-brand-green"
        }`}
      />
      {meta.touched && meta.error && (
        <span className="font-open-sans text-xs text-error">{meta.error}</span>
      )}
    </div>
  );
}

export default function LinkInsertDialog({ onClose }: { onClose: () => void }) {
  const { values, setFieldValue } = useFormikContext<{ body: string }>();

  return (
    <div className="fixed inset-0 z-50" onClick={onClose}>
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2" onClick={(e) => e.stopPropagation()}>
        <Formik
          initialValues={{ url: "", text: "" }}
          validationSchema={Yup.object({
            url: Yup.string().url("Düzgün URL daxil edin.").required("URL daxil edin."),
            text: Yup.string().required("Keçid mətnini daxil edin."),
          })}
          onSubmit={(linkValues) => {
            const insertion = `${linkValues.text} (${linkValues.url})`;
            setFieldValue("body", values.body ? `${values.body} ${insertion}` : insertion);
            onClose();
          }}
        >
          <Form className="flex items-start gap-3 rounded-xl bg-panel-bg p-3 shadow-[0px_0px_6px_2px_rgba(139,139,139,0.25)]">
            <LinkField name="url" placeholder="https://" />
            <LinkField name="text" placeholder="Keçid" />
            <button
              type="submit"
              className="flex h-[42px] w-[136px] items-center justify-center rounded-[10px] bg-brand-green font-poppins text-base font-medium text-white"
            >
              Tətbiq edin
            </button>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
