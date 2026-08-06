import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { works } from "@/data/works";

export function WorksSection() {
  return (
    <section id="works" className="scroll-mt-[52px] bg-[#edf0f0] px-6 py-[58px] sm:py-[70px] lg:scroll-mt-[50px] lg:min-h-[650px] lg:px-0 lg:py-[26px]">
      <SectionHeading>WORKS</SectionHeading>
      <div className="mx-auto mt-[78px] flex max-w-[650px] flex-col items-center gap-10 lg:mt-[85px] lg:grid lg:max-w-[700px] lg:grid-cols-2 lg:gap-[68px]">
        {works.map((work) => (
          <article key={work.title} className="flex flex-col items-center">
            <Image src={work.image} alt={work.alt} width={work.width} height={work.height} className={`h-auto object-contain ${work.imageClassName}`} />
            <h3 className="mt-4 text-[32px] leading-none lg:mt-[18px]">{work.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
