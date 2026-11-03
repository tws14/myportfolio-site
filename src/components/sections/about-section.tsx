import { SectionHeading } from "@/components/section-heading";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-[52px] bg-white px-6 py-[58px] sm:py-[78px] lg:scroll-mt-[50px] lg:min-h-[700px] lg:px-0 lg:py-[30px]">
      <SectionHeading>ABOUT</SectionHeading>
      <div className="mx-auto mt-[66px] max-w-[240px] sm:mt-[88px] sm:max-w-[440px] lg:mt-[68px] lg:max-w-[639px]">
        <p className="text-[29px] font-bold tracking-[0.12em] sm:text-[31px] lg:text-center lg:text-[30px] lg:tracking-[0.12em]">改装中</p>
      </div>
    </section>
  );
}
