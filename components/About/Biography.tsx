"use client";
import React from "react";
import Image from "next/image";
import { useI18n } from "@/i18n/I18nProvider";

const Biography = () => {
  const { dict } = useI18n();
  const t = dict.about;
  return (
    <section className="py-16 px-4 max-w-4xl mx-auto text-white">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-bold">{t.bioTitle}</h2>
          <p className="text-gray-300 leading-relaxed text-lg">{t.bio1}</p>
          <p className="text-gray-400 leading-relaxed text-lg">{t.bio2}</p>
          <p className="text-gray-400 leading-relaxed text-lg">
            {t.bio3Before}
            <span className="text-green-400 font-semibold">{t.bio3Factory}</span>
            {t.bio3Middle}
            <span className="text-green-400 font-semibold">{t.bio3Harness}</span>
            {t.bio3After}
          </p>
        </div>
        <div className="relative group">
          <div className="absolute -inset-1 bg-linear-to-r from-green-600 to-green-900 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <Image
            src="/images/profilepic.jpeg"
            alt={t.photoAlt}
            width={300}
            height={300}
            loading="eager"
            className="relative rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Biography;
