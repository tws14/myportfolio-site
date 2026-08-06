"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { works } from "@/data/works";

export function WorksSection() {
  const [selectedWork, setSelectedWork] = useState<(typeof works)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedWork && dialog && !dialog.open) dialog.showModal();
  }, [selectedWork]);

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  return (
    <section id="works" className="scroll-mt-[52px] bg-[#edf0f0] px-6 py-[58px] sm:py-[70px] lg:scroll-mt-[50px] lg:min-h-[650px] lg:px-0 lg:py-[26px]">
      <SectionHeading>WORKS</SectionHeading>
      <p className="mx-auto mt-8 max-w-[720px] text-center text-[16px] font-semibold leading-relaxed">
        Web制作やデザインを中心に、学習や個人制作を通じて作成した作品を掲載しています。
      </p>
      <div className="mx-auto mt-[52px] flex max-w-[1100px] flex-wrap justify-center gap-x-10 gap-y-14 lg:mt-[58px]">
        {works.map((work) => (
          <article key={work.image} className="flex w-full flex-col items-center sm:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.7rem)]">
            <button
              type="button"
              onClick={() => setSelectedWork(work)}
              className="relative h-[280px] w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6496f7]"
              aria-label={`${work.description}を拡大表示`}
            >
              <Image
                src={work.image}
                alt={work.alt}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="object-contain transition-transform duration-200 hover:scale-[1.02]"
              />
            </button>
            <h3 className="mt-4 text-[32px] leading-none lg:mt-[18px]">{work.title}</h3>
            <p className="mt-3 text-[16px] font-semibold">{work.description}</p>
            <p className="mt-1 text-[14px] font-semibold text-gray-600">{work.tool}</p>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setSelectedWork(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/80"
        aria-label="作品画像の拡大表示"
      >
        {selectedWork && (
          <div className="relative flex max-h-[92vh] max-w-[94vw] items-center justify-center rounded-sm bg-white p-3 sm:p-5">
            <Image
              src={selectedWork.image}
              alt={selectedWork.alt}
              width={selectedWork.width}
              height={selectedWork.height}
              sizes="94vw"
              className="h-auto max-h-[86vh] w-auto max-w-[88vw] object-contain"
            />
            <button
              type="button"
              onClick={closeDialog}
              className="absolute right-2 top-2 flex size-10 items-center justify-center rounded-full bg-black/70 text-2xl leading-none text-white transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="拡大表示を閉じる"
            >
              ×
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
