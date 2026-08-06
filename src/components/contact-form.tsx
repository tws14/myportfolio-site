"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", company: "" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(data.message ?? "送信に失敗しました。");
      reset();
      setStatus("success");
      setStatusMessage("お問い合わせを送信しました。ありがとうございます。");
    } catch (error) {
      setStatus("error");
      setStatusMessage(error instanceof Error ? error.message : "送信に失敗しました。時間をおいて再度お試しください。");
    }
  };

  const fieldClassName = "mt-2 block h-10 w-full rounded-md bg-white px-3 text-base outline-none ring-1 ring-transparent transition focus:ring-2 focus:ring-[#80aafb]";

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4 lg:mt-5 lg:space-y-3">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">会社名</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>
      <FieldError error={errors.name?.message}>
        <label htmlFor="name" className="block text-[17px] font-bold lg:text-[14px]">お名前</label>
        <input id="name" autoComplete="name" className={fieldClassName} aria-invalid={Boolean(errors.name)} {...register("name")} />
      </FieldError>
      <FieldError error={errors.email?.message}>
        <label htmlFor="email" className="block text-[17px] font-bold lg:text-[14px]">メールアドレス</label>
        <input id="email" type="email" autoComplete="email" className={fieldClassName} aria-invalid={Boolean(errors.email)} {...register("email")} />
      </FieldError>
      <FieldError error={errors.message?.message}>
        <label htmlFor="message" className="block text-[17px] font-bold lg:text-[14px]">お問い合わせ内容</label>
        <textarea id="message" className="mt-2 block h-[130px] w-full resize-y rounded-md bg-white px-3 py-2 text-base outline-none ring-1 ring-transparent transition focus:ring-2 focus:ring-[#80aafb] lg:h-[240px]" aria-invalid={Boolean(errors.message)} {...register("message")} />
      </FieldError>
      <div className="pt-1 text-center lg:pt-3">
        <button type="submit" disabled={isSubmitting} className="h-[34px] w-[118px] rounded-lg bg-[#80aafb] text-[16px] text-white transition hover:bg-[#6496f7] disabled:cursor-not-allowed disabled:opacity-60">
          {isSubmitting ? "送信中…" : "送信"}
        </button>
      </div>
      {status !== "idle" && <p className={`text-center text-sm ${status === "success" ? "text-emerald-700" : "text-red-700"}`} role="status">{statusMessage}</p>}
    </form>
  );
}

function FieldError({ children, error }: { children: React.ReactNode; error?: string }) {
  return <div>{children}{error && <p className="mt-1 text-sm text-red-700">{error}</p>}</div>;
}
