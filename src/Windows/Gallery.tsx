'use client';

import Image from 'next/image';
import React from 'react';
import type { GalleryImage } from '@/components/ImageModal';

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: '/Illustrations/blue.webp',
    alt: 'Digital illustration titled Blue by Mario Santos',
    title: 'Blue',
  },
  {
    src: '/Illustrations/kiki.webp',
    alt: 'Digital illustration of Kiki by Mario Santos',
    title: 'Kiki',
  },
  {
    src: '/Illustrations/arale.webp',
    alt: 'Digital illustration of Arale by Mario Santos',
    title: 'Arale',
  },
  {
    src: '/Illustrations/perl.webp',
    alt: 'Digital illustration titled Perl by Mario Santos',
    title: 'Perl',
  },
  {
    src: '/Illustrations/hatsune.webp',
    alt: 'Digital illustration of Hatsune Miku by Mario Santos',
    title: 'Hatsune',
  },
  {
    src: '/Illustrations/power.webp',
    alt: 'Digital illustration of Power by Mario Santos',
    title: 'Power',
  },
  {
    src: '/Illustrations/Llis.webp',
    alt: 'Digital illustration titled Llis by Mario Santos',
    title: 'Llis',
  },
  {
    src: '/Illustrations/butterfly.webp',
    alt: 'Digital illustration titled Butterfly by Mario Santos',
    title: 'Butterfly',
  },
];

interface GalleryProps {
  onImageClick: (index: number) => void;
}

const Gallery: React.FC<GalleryProps> = ({ onImageClick }) => {
  return (
    <div className="space-y-5 text-slate-900 dark:text-[#EEF4FF]">
      <div>
        <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-[#FDEBA1]">
          I love drawings and art in general.
        </h2>
        <p className="mt-1 text-base sm:text-lg text-slate-700 dark:text-[#D5E3FA]">
          Here are some of my most cherished digital illustrations — click any
          piece to view it full size.
        </p>
      </div>

      <div className="h-px bg-[#1DA4A4]/40 dark:bg-[#FDEBA1]/30" />

      <div>
        <h3 className="text-xl font-semibold text-[#0E7C7B] dark:text-[#FDEBA1] mb-4">
          Digital Illustration ({GALLERY_IMAGES.length})
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {GALLERY_IMAGES.map((img, index) => (
            <button
              key={img.src}
              type="button"
              onClick={() => onImageClick(index)}
              aria-label={`View ${img.title} illustration`}
              className="relative aspect-[4/3] w-full rounded-xl overflow-hidden cursor-pointer group bg-[#BCE7FA] dark:bg-[#233554] ring-1 ring-[#1DA4A4]/30 dark:ring-[#FDEBA1]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DA4A4] dark:focus-visible:outline-[#FDEBA1]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 260px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 text-left text-xs sm:text-sm font-medium text-white bg-gradient-to-t from-slate-950/75 via-slate-950/35 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                {img.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
