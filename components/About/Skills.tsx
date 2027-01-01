"use client";
import React from "react";
import { useI18n } from "@/i18n/I18nProvider";

const Skills = () => {
  const { dict } = useI18n();
  return (
    <section className="py-16 px-4 max-w-4xl mx-auto text-white">
      <h2 className="text-3xl font-bold mb-12">{dict.about.skillsTitle}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {dict.skills.map((s) => (
          <div key={s.group} className="p-6 rounded-2xl bg-green-950/20 border border-white/5 hover:border-green-800/60 transition-colors">
            <h3 className="text-green-400 font-semibold mb-4">{s.group}</h3>
            <div className="flex flex-wrap gap-2">
              {s.items.map((i) => (
                <span key={i} className="px-2.5 py-1 text-sm rounded-md bg-white/5 text-gray-300">
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
