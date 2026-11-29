"use client";

import Image from "next/image";
import { useState } from "react";

interface PhotoGalleryProps {
  title: string;
  images: string[];
}

const PhotoGallery = ({ title, images }: PhotoGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const previous = () =>
    setCurrentIndex((current) =>
      current === 0 ? images.length - 1 : current - 1,
    );
  const next = () =>
    setCurrentIndex((current) =>
      current === images.length - 1 ? 0 : current + 1,
    );

  return (
    <section className="mt-6" aria-label="Galería de fotografías">
      <div className="relative h-[280px] overflow-hidden rounded-2xl bg-neutral-100 sm:h-[420px]">
        <Image
          src={images[currentIndex]}
          alt={`${title}, fotografía demostrativa ${currentIndex + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 1120px"
          className="object-cover"
        />
        {images.length > 1 && (
          <>
            <button type="button" onClick={previous} className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-md">
              Anterior
            </button>
            <button type="button" onClick={next} className="absolute bottom-3 right-3 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-md">
              Siguiente
            </button>
          </>
        )}
      </div>
    </section>
  );
};

export default PhotoGallery;
