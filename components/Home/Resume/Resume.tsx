import React from "react";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { experiences, education } from "@/constants/experience";

const Tag = ({ label }: { label: string }) => (
  <span className="px-2.5 py-1 text-xs rounded-full bg-green-900/40 text-green-200 border border-green-800/50">
    {label}
  </span>
);

const Resume = () => {
  const recent = experiences.slice(0, 4);
  return (
    <div className="pt-20 pb-16">
      <div className="w-[90%] sm:w-[80%] xl:w-[75%] mx-auto grid grid-cols-1 xl:grid-cols-[3fr_2fr] gap-12">
        {/* WORK */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            My Work <span className="text-green-200">Experience</span>
          </h1>
          <div className="mt-10 space-y-6">
            {recent.map((exp) => (
              <div
                key={exp.org}
                className="bg-green-950/20 border border-white/5 hover:border-green-800/60 transition-all duration-300 p-5 sm:p-7 rounded-xl"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-gray-200 text-gray-700 text-xs sm:text-sm font-bold">
                    {exp.period}
                  </span>
                  {exp.current && (
                    <span className="flex items-center gap-1.5 text-xs text-green-300 font-medium">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      Current
                    </span>
                  )}
                </div>
                <h2 className="mt-3 text-lg sm:text-xl font-semibold text-gray-100">{exp.role}</h2>
                <p className="text-green-300 text-sm sm:text-base">{exp.org}</p>
                <p className="mt-3 text-gray-400 text-sm sm:text-base leading-relaxed">{exp.summary}</p>
                {exp.featured && (
                  <p className="mt-3 text-sm text-gray-300">
                    <span className="text-green-400 font-semibold">Flagship project:</span>{" "}
                    {exp.featured.name}, {exp.featured.role}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.tech.slice(0, 6).map((t) => (
                    <Tag key={t} label={t} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/about#experience"
            className="mt-8 inline-flex items-center gap-2 text-green-300 hover:text-green-200 font-medium"
          >
            See the full career path <BsArrowRight />
          </Link>
        </div>

        {/* EDUCATION */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Education & <span className="text-green-200">Certifications</span>
          </h1>
          <div className="mt-10 space-y-4">
            {education.map((ed) => (
              <div key={ed.title} className="flex gap-4 bg-green-950/20 border border-white/5 p-4 sm:p-5 rounded-xl">
                <span className="text-green-400 font-bold text-sm whitespace-nowrap pt-0.5">{ed.period}</span>
                <div>
                  <h2 className="text-gray-100 font-semibold">{ed.title}</h2>
                  <p className="text-gray-400 text-sm">{ed.place}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;
