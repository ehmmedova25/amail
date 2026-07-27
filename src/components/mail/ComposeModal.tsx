"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Formik, Form, useField } from "formik";
import * as Yup from "yup";
import {
  CloseIcon,
  MinimizeIcon,
  MaximizeIcon,
  UndoIcon,
  RedoIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  StrikethroughIcon,
  TextColorIcon,
  FontFamilyIcon,
  AlignLeftIcon,
  AlignCenterIcon,
  AlignRightIcon,
  ListIcon,
  ListOrderedIcon,
  LanguageIcon,
  LinkIcon,
  PaperclipIcon,
  ImageIcon,
  TrashIcon,
  ChevronDownIcon,
} from "../icons";
import { sendMail, saveMailDraft } from "@/lib/api/mail";
import LinkInsertDialog from "./LinkInsertDialog";

const validationSchema = Yup.object({
  to: Yup.string().email("E-poçt ünvanı düzgün deyil.").required("Alıcının ünvanını daxil edin."),
  subject: Yup.string().required("Mövzunu daxil edin."),
  body: Yup.string().test(
    "not-empty",
    "Mesaj mətnini daxil edin.",
    (value) => !!value && value.replace(/<[^>]*>/g, "").trim().length > 0
  ),
});

function ComposeInput({ name, placeholder, label }: { name: string; placeholder: string; label: string }) {
  const [field, meta] = useField(name);
  return (
    <div className="flex flex-col gap-2 pb-2">
      <div className="flex items-center gap-[18px]">
        <span className="shrink-0 font-open-sans text-sm text-text-primary">{label}</span>
        <input
          {...field}
          placeholder={placeholder}
          className="min-w-0 flex-1 font-open-sans text-sm text-text-muted focus:outline-none"
        />
      </div>
      <div className="h-px w-full bg-border-light" />
      {meta.touched && meta.error && (
        <span className="font-open-sans text-xs text-error">{meta.error}</span>
      )}
    </div>
  );
}

const FONTS = ["Poppins", "Open Sans", "Arial", "Georgia", "Courier New"];
const LANGUAGES = [
  { code: "az", label: "Azərbaycan" },
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" },
  { code: "tr", label: "Türkçe" },
];

type ComposeModalProps = {
  onClose: () => void;
  initialTo?: string;
  initialSubject?: string;
  initialBody?: string;
};

export default function ComposeModal({
  onClose,
  initialTo = "",
  initialSubject = "",
  initialBody = "",
}: ComposeModalProps) {
  const [maximized, setMaximized] = useState(false);
  const [linkDialogOpen, setLinkDialogOpen] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [openMenu, setOpenMenu] = useState<"font" | "align" | "list" | "language" | null>(null);
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [activeFormats, setActiveFormats] = useState<Set<string>>(new Set());
  const fileInputRef = useRef<HTMLInputElement>(null);
  const colorInputRef = useRef<HTMLInputElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openMenu) return;
    function handleClickOutside(e: MouseEvent) {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openMenu]);

  const FORMAT_COMMANDS = ["bold", "italic", "underline", "strikeThrough", "justifyLeft", "justifyCenter", "justifyRight", "insertUnorderedList", "insertOrderedList"];

  function refreshActiveFormats() {
    const next = new Set<string>();
    for (const command of FORMAT_COMMANDS) {
      if (document.queryCommandState(command)) next.add(command);
    }
    setActiveFormats(next);
  }

  function exec(command: string, value?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    setOpenMenu(null);
    refreshActiveFormats();
  }

  function toolbarButtonClass(command: string) {
    return `rounded p-1 hover:text-text-primary ${
      activeFormats.has(command) ? "bg-brand-green-hover text-brand-green" : ""
    }`;
  }

  function handleFilesSelected(fileList: FileList | null) {
    if (!fileList) return;
    setAttachments((prev) => [...prev, ...Array.from(fileList)]);
  }

  function removeAttachment(index: number) {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/20 px-4">
      <div
        className={`flex w-full flex-col items-stretch gap-4 overflow-hidden rounded-2xl bg-white pb-0 shadow-[0px_0px_6px_2px_rgba(139,139,139,0.25)] transition-[max-width,height] duration-150 ${
          maximized ? "h-[90vh] max-w-[1316px]" : "max-w-[672px]"
        }`}
      >
        <Formik
          initialValues={{ to: initialTo, subject: initialSubject, body: initialBody }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              await sendMail({ to: values.to, subject: values.subject, bodyHtml: values.body });
              onClose();
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting, values }) => (
            <>
            <Form className="flex min-h-0 flex-1 flex-col">
              <div className="flex h-[49px] shrink-0 items-center justify-between bg-brand-green-badge px-5">
                <span className="font-poppins text-base font-medium text-text-primary">Yeni məktub</span>
                <div className="flex items-center gap-3 text-text-secondary">
                  <button type="button" onClick={onClose} aria-label="Kiçilt">
                    <MinimizeIcon />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMaximized((m) => !m)}
                    aria-label="Böyüt"
                  >
                    <MaximizeIcon />
                  </button>
                  <button type="button" onClick={onClose} aria-label="Bağla">
                    <CloseIcon />
                  </button>
                </div>
              </div>

              <div className="flex min-h-0 flex-1 justify-between gap-4 overflow-y-auto px-5 pt-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C7C7C7]">
                      <Image src="/images/user-avatar-28a575.png" alt="" width={56} height={56} className="object-cover" />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <ComposeInput name="to" label="Kimə:" placeholder="Kimə" />
                      <ComposeInput name="subject" label="Mövzu:" placeholder="Mövzu" />
                      <RichTextBody
                        name="body"
                        placeholder="Mesajınızı buraya yazın..."
                        grow={maximized}
                        editorRef={editorRef}
                        lang={language.code}
                        onSelectionChange={refreshActiveFormats}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3.5 px-5 pb-4">
                    <div className="h-px w-full bg-border-light" />
                    <div ref={toolbarRef} className="relative flex flex-wrap items-center gap-4 text-text-secondary">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          tabIndex={-1}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => exec("undo")}
                          aria-label="Geri al"
                          className="hover:text-text-primary"
                        >
                          <UndoIcon />
                        </button>
                        <button
                          type="button"
                          tabIndex={-1}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => exec("redo")}
                          aria-label="Təkrarla"
                          className="hover:text-text-primary"
                        >
                          <RedoIcon />
                        </button>
                      </div>
                      <span className="h-7 w-px bg-border-light" />
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          tabIndex={-1}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => exec("bold")}
                          aria-label="Qalın"
                          aria-pressed={activeFormats.has("bold")}
                          className={toolbarButtonClass("bold")}
                        >
                          <BoldIcon />
                        </button>
                        <button
                          type="button"
                          tabIndex={-1}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => exec("italic")}
                          aria-label="Əyik"
                          aria-pressed={activeFormats.has("italic")}
                          className={toolbarButtonClass("italic")}
                        >
                          <ItalicIcon />
                        </button>
                        <button
                          type="button"
                          tabIndex={-1}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => exec("underline")}
                          aria-label="Altdan xətt"
                          aria-pressed={activeFormats.has("underline")}
                          className={toolbarButtonClass("underline")}
                        >
                          <UnderlineIcon />
                        </button>
                        <button
                          type="button"
                          tabIndex={-1}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => exec("strikeThrough")}
                          aria-label="Üstündən xətt"
                          aria-pressed={activeFormats.has("strikeThrough")}
                          className={toolbarButtonClass("strikeThrough")}
                        >
                          <StrikethroughIcon />
                        </button>
                        <button
                          type="button"
                          tabIndex={-1}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => colorInputRef.current?.click()}
                          aria-label="Mətn rəngi"
                          className="hover:text-text-primary"
                        >
                          <TextColorIcon />
                        </button>
                        <input
                          ref={colorInputRef}
                          type="color"
                          className="h-0 w-0 opacity-0"
                          onChange={(e) => exec("foreColor", e.target.value)}
                        />

                        <div className="relative">
                          <button
                            type="button"
                            tabIndex={-1}
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => setOpenMenu((m) => (m === "font" ? null : "font"))}
                            aria-label="Font"
                            className="hover:text-text-primary"
                          >
                            <FontFamilyIcon />
                          </button>
                          {openMenu === "font" && (
                            <div className="absolute bottom-full left-0 z-10 mb-2 w-[160px] rounded-lg border border-border-light bg-white py-1 shadow-[0px_0px_6px_2px_rgba(139,139,139,0.15)]">
                              {FONTS.map((f) => (
                                <button
                                  key={f}
                                  type="button"
                                  tabIndex={-1}
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={() => exec("fontName", f)}
                                  className="block w-full px-3 py-1.5 text-left font-open-sans text-sm text-text-primary hover:bg-section-bg"
                                  style={{ fontFamily: f }}
                                >
                                  {f}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="relative">
                          <button
                            type="button"
                            tabIndex={-1}
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => setOpenMenu((m) => (m === "align" ? null : "align"))}
                            aria-label="Mətn düzləndirmə"
                            className="flex items-center gap-0.5 hover:text-text-primary"
                          >
                            <AlignLeftIcon />
                            <ChevronDownIcon className="h-[7px] w-[7px]" />
                          </button>
                          {openMenu === "align" && (
                            <div className="absolute bottom-full left-0 z-10 mb-2 flex gap-1 rounded-lg border border-border-light bg-white p-1 shadow-[0px_0px_6px_2px_rgba(139,139,139,0.15)]">
                              <button type="button" tabIndex={-1} onMouseDown={(e) => e.preventDefault()} onClick={() => exec("justifyLeft")} aria-label="Sola düzləndir" className={`hover:bg-section-bg ${toolbarButtonClass("justifyLeft")}`}>
                                <AlignLeftIcon />
                              </button>
                              <button type="button" tabIndex={-1} onMouseDown={(e) => e.preventDefault()} onClick={() => exec("justifyCenter")} aria-label="Ortaya düzləndir" className={`hover:bg-section-bg ${toolbarButtonClass("justifyCenter")}`}>
                                <AlignCenterIcon />
                              </button>
                              <button type="button" tabIndex={-1} onMouseDown={(e) => e.preventDefault()} onClick={() => exec("justifyRight")} aria-label="Sağa düzləndir" className={`hover:bg-section-bg ${toolbarButtonClass("justifyRight")}`}>
                                <AlignRightIcon />
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="relative">
                          <button
                            type="button"
                            tabIndex={-1}
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => setOpenMenu((m) => (m === "list" ? null : "list"))}
                            aria-label="Siyahı"
                            className="flex items-center gap-0.5 hover:text-text-primary"
                          >
                            <ListIcon />
                            <ChevronDownIcon className="h-[7px] w-[7px]" />
                          </button>
                          {openMenu === "list" && (
                            <div className="absolute bottom-full left-0 z-10 mb-2 flex gap-1 rounded-lg border border-border-light bg-white p-1 shadow-[0px_0px_6px_2px_rgba(139,139,139,0.15)]">
                              <button type="button" tabIndex={-1} onMouseDown={(e) => e.preventDefault()} onClick={() => exec("insertUnorderedList")} aria-label="Nöqtəli siyahı" className={`hover:bg-section-bg ${toolbarButtonClass("insertUnorderedList")}`}>
                                <ListIcon />
                              </button>
                              <button type="button" tabIndex={-1} onMouseDown={(e) => e.preventDefault()} onClick={() => exec("insertOrderedList")} aria-label="Nömrəli siyahı" className={`hover:bg-section-bg ${toolbarButtonClass("insertOrderedList")}`}>
                                <ListOrderedIcon />
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="relative">
                          <button
                            type="button"
                            tabIndex={-1}
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => setOpenMenu((m) => (m === "language" ? null : "language"))}
                            aria-label="Dil"
                            className="hover:text-text-primary"
                          >
                            <LanguageIcon />
                          </button>
                          {openMenu === "language" && (
                            <div className="absolute bottom-full left-0 z-10 mb-2 w-[150px] rounded-lg border border-border-light bg-white py-1 shadow-[0px_0px_6px_2px_rgba(139,139,139,0.15)]">
                              {LANGUAGES.map((l) => (
                                <button
                                  key={l.code}
                                  type="button"
                                  tabIndex={-1}
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={() => {
                                    setLanguage(l);
                                    setOpenMenu(null);
                                  }}
                                  className={`block w-full px-3 py-1.5 text-left font-open-sans text-sm hover:bg-section-bg ${
                                    l.code === language.code ? "text-brand-green" : "text-text-primary"
                                  }`}
                                >
                                  {l.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {attachments.length > 0 && (
                      <div className="flex flex-wrap gap-2 pb-2">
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
                  </div>

                  <div className="flex items-center justify-between bg-panel-bg px-5 py-3">
                    <div className="flex items-center gap-5">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex h-10 w-[124px] items-center justify-center rounded-[10px] bg-brand-green-accent font-poppins text-sm font-medium text-white disabled:opacity-50"
                      >
                        {isSubmitting ? "Göndərilir..." : "Göndər"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          saveMailDraft({
                            to: values.to,
                            subject: values.subject,
                            bodyHtml: values.body,
                          }).finally(onClose)
                        }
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
                    <button type="button" onClick={onClose} aria-label="Sil" className="text-text-secondary">
                      <TrashIcon />
                    </button>
                  </div>
            </Form>
            {linkDialogOpen && <LinkInsertDialog onClose={() => setLinkDialogOpen(false)} />}
            </>
          )}
        </Formik>
      </div>
    </div>
  );
}

function RichTextBody({
  name,
  placeholder,
  grow = false,
  editorRef,
  lang,
  onSelectionChange,
}: {
  name: string;
  placeholder: string;
  grow?: boolean;
  editorRef: React.RefObject<HTMLDivElement | null>;
  lang: string;
  onSelectionChange: () => void;
}) {
  const [, meta, helpers] = useField(name);
  const [isEmpty, setIsEmpty] = useState(!meta.initialValue);

  useEffect(() => {
    if (editorRef.current && meta.initialValue) {
      editorRef.current.innerHTML = meta.initialValue;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleInput() {
    const html = editorRef.current?.innerHTML ?? "";
    helpers.setValue(html);
    setIsEmpty(!editorRef.current?.textContent?.trim());
    onSelectionChange();
  }

  return (
    <div className={`relative flex flex-col ${grow ? "min-h-[176px] flex-1" : "h-[176px]"}`}>
      {isEmpty && (
        <span className="pointer-events-none absolute left-0 top-0 font-open-sans text-sm text-text-muted">
          {placeholder}
        </span>
      )}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        lang={lang}
        onInput={handleInput}
        onKeyUp={onSelectionChange}
        onMouseUp={onSelectionChange}
        onFocus={onSelectionChange}
        onBlur={() => helpers.setTouched(true)}
        className="flex-1 overflow-y-auto font-open-sans text-sm text-text-primary focus:outline-none"
      />
      {meta.touched && meta.error && (
        <span className="font-open-sans text-xs text-error">{meta.error}</span>
      )}
    </div>
  );
}
