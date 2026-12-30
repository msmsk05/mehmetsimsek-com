"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import type { Locale } from "@/lib/i18n";

const formText = {
  en: {
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@company.com",
    company: "Company",
    companyPlaceholder: "Company or organization",
    message: "What can I help with?",
    messagePlaceholder: "Tell me about your project, challenge or idea...",
    send: "Send message",
    privacyNote: "Your details are only used to answer your message.",
    privacyLink: "Privacy statement",
    privacyHref: "/privacy",
    sending: "Sending...",
    success: "Thanks. Your message was received successfully.",
    sendError: "Unable to send your message. Please try again.",
    invalid: "Please check the form and try again.",
    tooMany: "Too many messages. Please try again later.",
  },
  tr: {
    name: "Ad soyad",
    namePlaceholder: "Adınız ve soyadınız",
    email: "E-posta",
    emailPlaceholder: "siz@sirket.com",
    company: "Şirket (isteğe bağlı)",
    companyPlaceholder: "Şirket veya kurum",
    message: "Size nasıl yardımcı olabilirim?",
    messagePlaceholder: "Eğitim ihtiyacınızı veya projenizi anlatın...",
    send: "Mesajı gönder",
    privacyNote: "Bilgileriniz yalnızca mesajınızı yanıtlamak için kullanılır.",
    privacyLink: "Gizlilik bildirimi",
    privacyHref: "/tr/gizlilik",
    sending: "Gönderiliyor...",
    success: "Teşekkürler. Mesajınız ulaştı.",
    sendError: "Mesajınız gönderilemedi. Lütfen tekrar deneyin.",
    invalid: "Lütfen formu kontrol edip tekrar deneyin.",
    tooMany: "Çok fazla mesaj gönderildi. Lütfen daha sonra tekrar deneyin.",
  },
};

type Status =
  | { type: "idle"; message: "" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export default function ContactForm({ locale = "en" }: { locale?: Locale }) {
  const text = formText[locale];
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [status, setStatus] = useState<Status>({
    type: "idle",
    message: "",
  });

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);

    setStatus({
      type: "idle",
      message: "",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
  name: formData.get("name"),
  email: formData.get("email"),
  company: formData.get("company"),
  message: formData.get("message"),
  contactReference: formData.get("contact_reference"),
}),
      });

      const data = await response.json();

      if (!response.ok) {
        // The API replies in English, so other languages use their own text.
        const localizedError =
          response.status === 429
            ? text.tooMany
            : response.status === 400
              ? text.invalid
              : text.sendError;

        throw new Error(
          locale === "en" ? data.error || text.sendError : localizedError
        );
      }

      setStatus({
        type: "success",
        message:
          text.success,
      });

      form.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error && !(error instanceof TypeError)
            ? error.message
            : text.sendError,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 space-y-6"
    >
      <div
  aria-hidden="true"
  className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
>
  <label htmlFor="contact_reference">
    Leave this field empty
  </label>

  <input
    id="contact_reference"
    name="contact_reference"
    type="text"
    tabIndex={-1}
    autoComplete="new-password"
  />
</div>
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {text.name}
        </label>

        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          maxLength={100}
          placeholder={text.namePlaceholder}
          className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {text.email}
        </label>

        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          placeholder={text.emailPlaceholder}
          className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div>
        <label
          htmlFor="company"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {text.company}
        </label>

        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          maxLength={150}
          placeholder={text.companyPlaceholder}
          className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {text.message}
        </label>

        <textarea
          id="message"
          name="message"
          rows={6}
          required
          minLength={20}
          maxLength={5000}
          placeholder={text.messagePlaceholder}
          className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {status.type === "success" && (
        <div
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
        >
          {status.message}
        </div>
      )}

      {status.type === "error" && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {status.message}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting
          ? text.sending
          : text.send}
      </button>

      <p className="text-sm text-gray-500">
        {text.privacyNote}{" "}
        <Link
          href={text.privacyHref}
          className="font-medium text-blue-600 underline underline-offset-4"
        >
          {text.privacyLink}
        </Link>
      </p>
    </form>
  );
}