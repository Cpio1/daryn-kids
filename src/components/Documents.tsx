"use client";

import { FolderOpen } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { documentsFolderUrl } from "@/data/documents";
import { Reveal, SectionHeading } from "./ui";
import { Flower, Sparkle } from "./decor/Decor";
import { Mascot } from "./Mascot";
import { btnPrimary } from "@/lib/styles";

export function Documents() {
  const { t } = useLanguage();

  return (
    <section id="documents" aria-labelledby="documents-title" className="relative overflow-hidden bg-white pb-12 pt-[92px] sm:pb-16 sm:pt-[108px] lg:py-20">
      <div aria-hidden className="dotted-bg absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div aria-hidden className="mask-blob2 pointer-events-none absolute -left-20 bottom-0 h-48 w-48 bg-lavender-soft sm:h-64 sm:w-64" />
      <Sparkle className="absolute right-[10%] top-14 hidden h-6 w-6 md:block" color="#F472B6" />
      <Flower className="absolute left-[8%] top-20 hidden h-7 w-7 md:block" color="#FFE08A" center="#F472B6" />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <Mascot
          name="documents"
          delay={500}
          className="absolute -top-[84px] right-3 h-[80px] sm:-top-[100px] sm:right-6 sm:h-[96px] lg:right-[4%] lg:-top-2 lg:h-[150px]"
        />
        <SectionHeading id="documents-title" eyebrow={t.documents.eyebrow} title={t.documents.title} text={t.documents.text} eyebrowClass="bg-lavender" />

        <Reveal className="mt-7 flex justify-center">
          <a
            href={documentsFolderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnPrimary} min-h-14 px-7 text-base`}
          >
            <FolderOpen className="h-5 w-5 shrink-0" aria-hidden />
            {t.documents.viewAll}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
