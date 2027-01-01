"use client";
import React from "react";
import Image from "next/image";

const Biography = () => {
  return (
    <section className="py-16 px-4 max-w-4xl mx-auto text-white">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-bold">Hey there! 👋</h2>
          <p className="text-gray-300 leading-relaxed text-lg">
            I&apos;m David, a Senior Consultant and Tech Lead based in Barcelona with 8+ years building the
            machinery that lets software get built, tested and shipped reliably.
          </p>
          <p className="text-gray-400 leading-relaxed text-lg">
            I started in QA and test automation, led a testing-as-a-service platform, shipped AMAIA, an AI
            product for software testing, and took the CI/CD and Kubernetes side of it into production.
          </p>
          <p className="text-gray-400 leading-relaxed text-lg">
            Today I&apos;m building a <span className="text-green-400 font-semibold">software factory</span> and the{" "}
            <span className="text-green-400 font-semibold">agent harness</span> behind it: rules, skills, tools and
            quality gates that keep AI-written code reviewed, tested and inside the architecture. I use Claude Code
            every day, and I care as much about validating what agents produce as about what they can do.
          </p>
        </div>
        <div className="relative group">
          <div className="absolute -inset-1 bg-linear-to-r from-green-600 to-green-900 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <Image
            src="/images/profilepic.jpeg"
            alt="David Pol Sanchez"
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
