import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-[52px] bg-[#f0f0f0] px-4 py-7 sm:px-10 sm:py-10 lg:scroll-mt-[50px] lg:min-h-[700px] lg:px-0 lg:py-[34px]">
      <div className="mx-auto w-full lg:max-w-[1000px]">
        <SectionHeading>CONTACT</SectionHeading>
        <p className="mt-6 text-center text-[15px] font-medium leading-4 sm:text-base lg:mt-[46px] lg:text-[14px]">
          ご質問等ございましたら、こちらのフォームよりお気軽にお問い合わせください。
        </p>
        <ContactForm />
      </div>
    </section>
  );
}
