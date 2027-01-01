import React from "react";
import Image from "next/image";

type Project = {
  title: string;
  tags: string;
  description?: string;
  image?: string;
  // Fill colour around images whose ratio differs from the card frame.
  background?: string;
  url?: string;
};

const projects: Project[] = [
  {
    title: "Badiu Launcher",
    tags: "Android, Product, Web",
    description: "Android launcher with an A–Z bar with magnifier, a macOS-style favourites dock and a widgets area.",
    image: "/images/badiu-launcher.png",
    background: "#1D45C4",
    url: "https://badiulauncher.org/",
  },
  {
    title: "Six Protec",
    tags: "Web, Client project, Cloudflare Workers",
    description: "Trilingual (CA/ES/EN) website for a data protection (GDPR) and online marketing business in Badalona.",
    image: "/images/sixprotec.png",
    background: "#263B81",
    url: "https://sixprotec.davidpolsanchezm98.workers.dev/",
  },
];

const Card = ({ p }: { p: Project }) => {
  const body = (
    <>
      {p.image ? (
        <div
          className="relative aspect-849/630 rounded-lg overflow-hidden bg-white/5"
          style={p.background ? { backgroundColor: p.background } : undefined}
        >
          <Image
            src={p.image}
            alt={p.title}
            fill
            sizes="(min-width: 768px) 35vw, 70vw"
            className="object-contain"
          />
        </div>
      ) : (
        <div className="aspect-849/630 rounded-lg bg-linear-to-br from-green-900/60 via-green-950 to-black border border-green-900/60 flex items-center justify-center">
          <span className="text-3xl sm:text-4xl font-bold text-green-200/80">{p.title}</span>
        </div>
      )}
      <h2 className="mt-4 text-xl sm:text-2xl font-semibold text-white">{p.title}</h2>
      <p className="pt-2 font-medium text-white/80">{p.tags}</p>
      {p.description && <p className="pt-2 text-gray-400">{p.description}</p>}
    </>
  );
  return p.url ? (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className="block hover:opacity-90 transition-opacity">
      {body}
    </a>
  ) : (
    <div>{body}</div>
  );
};

const Projects = () => {
  return (
    <div className="pt-16 pb-16">
      <h1 className="text-center text-2xl md:text-4xl xl:text-5xl font-bold text-white">
        A small selection of recent <span className="text-green-300"> Projects </span>
      </h1>
      <div className="w-[70%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
        {projects.map((p) => (
          <Card key={p.title} p={p} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
