"use client";
import React from "react";
import { useI18n } from "@/i18n/I18nProvider";

const Tag = ({ label }: { label: string }) => (
  <span className="px-2.5 py-1 text-xs rounded-full bg-green-900/30 text-green-200 border border-green-800/40">
    {label}
  </span>
);

const Timeline = () => {
  const { dict } = useI18n();
  const experiences = dict.experiences;
  return (
    <section id="experience" className="py-16 px-4 max-w-4xl mx-auto text-white scroll-mt-24">
      <h2 className="text-3xl font-bold mb-3">{dict.about.experienceTitle}</h2>
      <p className="text-gray-400 mb-12">{dict.about.experienceIntro}</p>
      <div>
        {experiences.map((exp, index) => (
          <div key={exp.org} className="flex gap-4 md:gap-8 group">
            <div className="flex flex-col items-center">
              <div
                className={`w-4 h-4 rounded-full border-4 border-black ring-2 shrink-0 ${
                  exp.current ? "bg-green-400 ring-green-500" : "bg-green-700 ring-green-900"
                }`}
              />
              {index !== experiences.length - 1 && (
                <div className="w-1 h-full bg-gray-800 -mt-px group-hover:bg-green-900 transition-colors duration-300" />
              )}
            </div>
            <div className="pb-12">
              <span className="text-sm font-medium text-green-500 uppercase tracking-wider">{exp.period}</span>
              <h3 className="text-xl font-bold mt-1">{exp.role}</h3>
              <p className="text-gray-300 font-medium">{exp.org}</p>
              <p className="mt-3 text-gray-400 leading-relaxed max-w-2xl">{exp.summary}</p>
              <ul className="mt-3 space-y-1.5 text-gray-400 max-w-2xl list-disc pl-5 marker:text-green-600">
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <Tag key={t} label={t} />
                ))}
              </div>
              {exp.featured && (
                <div className="mt-6 ml-1 border-l-2 border-green-700 pl-5 py-1 bg-green-950/20 rounded-r-lg">
                  <span className="text-xs font-semibold text-green-400 uppercase tracking-wider">
                    {dict.resume.flagship}
                  </span>
                  <h4 className="text-lg font-bold mt-1">{exp.featured.name}</h4>
                  <p className="text-gray-300">{exp.featured.role}</p>
                  <ul className="mt-2 space-y-1.5 text-gray-400 list-disc pl-5 marker:text-green-600">
                    {exp.featured.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="mt-3 mb-2 flex flex-wrap gap-2">
                    {exp.featured.tech.map((t) => (
                      <Tag key={t} label={t} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
