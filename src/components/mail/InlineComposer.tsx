"use client";

import { useRef, useState } from "react";
import { Formik, Form, useField } from "formik";
import * as Yup from "yup";
import { PaperclipIcon, LinkIcon, ImageIcon, TrashIcon, CloseIcon } from "../icons";
import LinkInsertDialog from "./LinkInsertDialog";
import { sendMail, type MailDetail } from "@/lib/api/mail";
import { buildQuoteSubject, buildForwardQuote } from "@/lib/mailQuote";

function ToField({ mode, mail }: { mode: "reply" | "forward"; mail: MailDetail }) {
  const [field] = useField("to");
  if (mode === "reply") {
    return (
      <div className="flex min-w-0 items-center gap-1.5">
        <span className="shrink-0 font-poppins text-base text-text-secondary">Kimə:</span>
        <span className="shrink-0 font-poppins text-base font-medium text-text-primary">{mail.senderName}</span>
        <span className="h-4 w-px shrink-0 bg-[#ECECEC]" />
        <span className="min-w-0 truncate font-open-sans text-sm text-text-secondary">{mail.senderEmail}</span>
      </div>
    );
  }
  return (
    <div className="flex min-w-0 flex-1 items-center gap-1.5">
      <span className="shrink-0 font-poppins text-base text-text-primary">Kimə:</span>
      <input
        {...field}
        placeholder="E-poçt ünvanını daxil edin..."
        className="min-w-0 flex-1 bg-transparent font-poppins text-base text-text-primary placeholder:text-text-secondary focus:outline-none"
      />
    </div>
  );
}

function BodyTextarea({ placeholder }: { placeholder: string }) {
  const [field, meta] = useField("body");
  return (
    <div className="flex flex-col gap-1 px-5 pt-4">
      <textarea
        {...field}
        placeholder={placeholder}
        rows={3}
        className="min-h-[64px] resize-none font-open-sans text-base text-text-primary placeholder:text-text-muted focus:outline-none"
      />
      {meta.touched && meta.error && (
        <span className="font-open-sans text-xs text-error">{meta.error}</span>
      )}
    </div>
  );
}

type InlineComposerProps = {
  mode: "reply" | "forward";
  mail: MailDetail;
  onClose: () => void;
};

export default function InlineComposer({ mode, mail, onClose }: InlineComposerProps) {
  const [linkDialogOpen, setLinkDialogOpen] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const quote = mode === "forward" ? buildForwardQuote(mail) : null;

  function handleFilesSelected(fileList: FileList | null) {
    if (!fileList) return;
    setAttachments((prev) => [...prev, ...Array.from(fileList)]);
  }

  function removeAttachment(index: number) {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  }

  const validationSchema = Yup.object({
    to:
      mode === "forward"
        ? Yup.string().email("E-poçt ünvanı düzgün deyil.").required("Alıcının ünvanını daxil edin.")
        : Yup.string(),
  });

  return (
    <div className="w-full overflow-hidden rounded-2xl bg-white shadow-[0px_0px_6px_0px_rgba(158,158,158,0.25)]">
      <Formik
        initialValues={{ to: mode === "forward" ? "" : mail.senderEmail, body: "" }}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            const quoteText = quote
              ? `\n\n${quote.separator}\n${quote.from}\n${quote.date}\n${quote.subject}\n\n${quote.paragraphs.join("\n\n")}`
              : "";
            await sendMail({
              to: values.to,
              subject: buildQuoteSubject(mail, mode),
              bodyHtml: `${values.body}${quoteText}`.trim(),
            });
            onClose();
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <>
            <Form className="flex flex-col">
              <div className="flex items-center justify-between gap-3 bg-brand-green-badge px-5 py-3">
                <ToField mode={mode} mail={mail} />
                <button type="button" onClick={onClose} aria-label="Bağla" className="shrink-0 text-text-primary">
                  <CloseIcon className="h-6 w-6" />
                </button>
              </div>

              <BodyTextarea placeholder="Mesajınızı buraya yazın..." />

              {quote && (
                <div className="flex flex-col gap-6 px-5 pb-2 pt-6">
                  <span className="font-poppins text-base text-[#6B7280]">{quote.separator}</span>
                  <div className="flex flex-col gap-1">
                    <span className="font-open-sans text-sm font-semibold text-text-secondary">{quote.from}</span>
                    <span className="font-open-sans text-sm font-semibold text-text-secondary">{quote.date}</span>
                    <span className="font-open-sans text-sm font-semibold text-text-secondary">{quote.subject}</span>
                  </div>
                  <div className="flex flex-col gap-4">
                    {quote.paragraphs.map((p, i) => (
                      <p key={i} className="font-open-sans text-base text-text-primary">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {attachments.length > 0 && (
                <div className="flex flex-wrap gap-2 px-5 pb-2">
                  {attachments.map((file, i) => (
                    <span
                      key={`${file.name}-${i}`}
                      className="flex items-center gap-1.5 rounded-md bg-brand-green-badge px-3 py-2"
                    >
                      <PaperclipIcon className="h-4 w-4 text-text-primary" />
                      <span className="max-w-[160px] truncate font-poppins text-sm text-text-primary">
                        {file.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeAttachment(i)}
                        aria-label={`${file.name} qoşmasını sil`}
                        className="text-text-primary"
                      >
                        <CloseIcon className="h-4 w-4" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between bg-panel-bg px-5 py-4">
                <div className="flex items-center gap-5">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex h-10 w-[124px] items-center justify-center rounded-[10px] bg-brand-green-accent font-poppins text-sm font-medium text-white disabled:opacity-50"
                  >
                    {isSubmitting ? "Göndərilir..." : mode === "reply" ? "Göndər" : "Yönləndir"}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex h-10 w-[124px] items-center justify-center rounded-[10px] border border-brand-green-accent font-poppins text-sm font-medium text-brand-green-accent"
                  >
                    Yadda saxla
                  </button>
                  <div className="flex items-center gap-3 text-text-secondary">
                    <button
                      type="button"
                      onClick={() => setLinkDialogOpen(true)}
                      aria-label="Keçid əlavə et"
                      className="hover:text-text-primary"
                    >
                      <LinkIcon />
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      aria-label="Qoşma əlavə et"
                      className="hover:text-text-primary"
                    >
                      <PaperclipIcon />
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      aria-label="Şəkil əlavə et"
                      className="hover:text-text-primary"
                    >
                      <ImageIcon />
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        handleFilesSelected(e.target.files);
                        e.target.value = "";
                      }}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Sil"
                  className="text-text-secondary hover:text-text-primary"
                >
                  <TrashIcon />
                </button>
              </div>
            </Form>
            {linkDialogOpen && <LinkInsertDialog onClose={() => setLinkDialogOpen(false)} />}
          </>
        )}
      </Formik>
    </div>
  );
}
