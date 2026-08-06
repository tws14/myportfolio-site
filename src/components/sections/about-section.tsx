import { SectionHeading } from "@/components/section-heading";

const profile = [
  "大阪生まれ、愛知出身。大学進学で東京へ。飲食店で8年ほど働いたのちに、SEに転職し3年ほど経験。",
  "プログラムの設計やコーディングだけでなく、チームリーダーなど管理業務なども経験。",
  "現在は、デジタルマーケティング、Webデザイン、英語などスキルを習得することに専念。",
  "趣味は旅行、映画やドラマ鑑賞、ジム、ゴルフ、競馬など。",
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-[52px] bg-white px-6 py-[58px] sm:py-[78px] lg:scroll-mt-[50px] lg:min-h-[700px] lg:px-0 lg:py-[30px]">
      <SectionHeading>ABOUT</SectionHeading>
      <div className="mx-auto mt-[66px] max-w-[240px] sm:mt-[88px] sm:max-w-[440px] lg:mt-[68px] lg:max-w-[639px]">
        <h3 className="text-[29px] font-bold tracking-[0.12em] sm:text-[31px] lg:text-center lg:text-[30px] lg:tracking-[0.12em]">Wataru Taniura</h3>
        <div className="mt-[46px] space-y-8 text-[17px] font-bold leading-[1.72] tracking-[0.08em] sm:text-[16px] lg:mt-[45px] lg:space-y-7 lg:text-[16px] lg:leading-[1.8] lg:tracking-[0.08em]">
          {profile.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}
