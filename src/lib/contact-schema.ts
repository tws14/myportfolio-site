import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "お名前を入力してください。").max(80, "お名前は80文字以内で入力してください。"),
  email: z.string().trim().email("メールアドレスの形式で入力してください。").max(254, "メールアドレスは254文字以内で入力してください。"),
  message: z.string().trim().min(10, "お問い合わせ内容は10文字以上で入力してください。").max(3000, "お問い合わせ内容は3,000文字以内で入力してください。"),
  company: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
