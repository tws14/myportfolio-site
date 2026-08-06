import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/data/skills";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-[52px] bg-white px-6 py-[58px] sm:py-[70px] lg:scroll-mt-[50px] lg:min-h-[639px] lg:px-0 lg:py-[29px]">
      <SectionHeading>SKILLS</SectionHeading>
      <div className="mx-auto mt-[76px] grid max-w-[960px] grid-cols-1 gap-[84px] text-center sm:grid-cols-2 sm:gap-10 lg:mt-[81px] lg:max-w-[960px] lg:gap-[90px]">
        {skillGroups.map((group) => (
          <section key={group.title}>
            <h3 className="mx-auto max-w-[360px] text-[31px] font-medium leading-[1.05] lg:text-[30px] lg:leading-[1.15]">{group.title}</h3>
            <ul className="mt-5 space-y-1 text-[29px] leading-[1.25] lg:mt-5 lg:space-y-1 lg:text-[29px] lg:leading-[1.25]">
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
