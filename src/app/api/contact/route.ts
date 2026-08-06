import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json({ message: "入力内容を確認してください。" }, { status: 400 });
  }

  const { name, email, message, company } = parsed.data;
  if (company) return Response.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) {
    return Response.json({ message: "メール送信の設定が完了していません。" }, { status: 503 });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `ポートフォリオサイトからのお問い合わせ：${name}`,
    text: `お名前: ${name}\nメールアドレス: ${email}\n\nお問い合わせ内容:\n${message}`,
  });

  if (error) {
    return Response.json({ message: "送信に失敗しました。時間をおいて再度お試しください。" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
