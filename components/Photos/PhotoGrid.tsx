"use client";
import React from "react";
import PhotoItem from "./PhotoItem";
import Lightbox, { type Photo } from "./Lightbox";
import { useI18n } from "@/i18n/I18nProvider";
import type { Dictionary } from "@/i18n/dictionaries/en";

// Alt texts live in the dictionaries (photos.alts.<name>).
const photoNames: (keyof Dictionary["photos"]["alts"])[] = [
  "architecture",
  "art",
  "nature_path",
  "chinatown",
  "ferris_wheel",
  "red_cabin",
];

const PhotoGrid = () => {
  const { dict } = useI18n();
  const photos: Photo[] = photoNames.map((name) => ({
    src: `/images/photos/${name}.png`,
    alt: dict.photos.alts[name],
  }));
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((photo, index) => (
          <PhotoItem
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            eager={index < 3}
            onOpen={() => setOpenIndex(index)}
          />
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          photos={photos}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </section>
  );
};

export default PhotoGrid;
