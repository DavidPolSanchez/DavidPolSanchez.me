import React from "react";
import BlogPost from "@/components/Blog/BlogPost";
import { notFound } from "next/navigation";

import { blogPostsContent } from "@/content/blog/blogData";

export default async function Page({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { slug } = await params;
  const post = blogPostsContent[slug];

  if (!post) {
    notFound();
  }

  return (
    <BlogPost
      title={post.title}
      date={post.date}
      views={post.views}
      content={post.content}
    />
  );
}
