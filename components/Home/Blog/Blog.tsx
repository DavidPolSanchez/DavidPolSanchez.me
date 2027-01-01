import React from "react";
import BlogCard from "./BlogCard";
import { useI18n } from "@/i18n/I18nProvider";

const Blog = () => {
  const { dict, href } = useI18n();
  return (
    <div className="pt-16 pb-16">
      <h1 className="text-center text-2xl md:text-4xl xl:text-5xl font-bold text-white">
        {dict.homeBlog.title} <span className="text-green-300"> {dict.homeBlog.accent} </span>
      </h1>
      <div className="w-[70%] mx-auto grid grid-cols-1 xl:grid-cols-3 xl:gap-4 gap-10 items-center mt-16">
        <div>
          <BlogCard
            href={href("/blog/Digitalnomadblog")}
            image="/images/blogdigitalnomad.jpg"
            title="HOW I REACHED REMOTE WORK"
            date="October 04, 2026"
            tags={["Remote Work", "Digital Nomad", "Lifestyle"]}
          />
        </div>
        <div>
          <BlogCard
            image="/images/blogsocialmedia.png"
            title="Understanding React Hooks: A Comprehensive Guide"
            date="August 15, 2023"
            tags={["React", "JavaScript", "hooks"]}
            href={""} />
        </div>
        <div>
          <BlogCard
            image="/images/blogcomingsoon.png"
            title="Understanding React Hooks: A Comprehensive Guide"
            date="August 15, 2023"
            tags={["React", "JavaScript", "hooks"]}
            href={""} />
        </div>
      </div>
    </div>
  );
};

export default Blog;
