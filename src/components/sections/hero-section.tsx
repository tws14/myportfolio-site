import Image from "next/image";

export function HeroSection() {
  return (
    <section id="top" className="relative h-[546px] overflow-hidden lg:h-[700px]">
      <Image src="/images/hero-background.png" alt="デスクの上のキーボード、コーヒー、ペン" fill priority sizes="100vw" className="object-cover object-[70%_center] sm:object-[65%_center] lg:object-center" />
      <h1 className="absolute left-[52px] top-[190px] text-[28px] font-bold leading-[1.1] tracking-[0.16em] text-black sm:text-[40px] lg:left-[12.2%] lg:top-[270px] lg:text-[58px]">
        WATARU<br />
        TANIURA
      </h1>
    </section>
  );
}
