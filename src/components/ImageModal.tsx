'use client';

import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';

export interface GalleryImage {
  src: string;
  alt: string;
  title: string;
}

interface ImageModalProps {
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

const ImageModal: React.FC<ImageModalProps> = ({
  images,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const image = images[currentIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + images.length) % images.length);
      } else if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % images.length);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [currentIndex, images.length, onClose, onNavigate]);

  if (!image || typeof document === 'undefined') return null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate((currentIndex + 1) % images.length);
  };

  return ReactDOM.createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${image.title} artwork preview`}
      className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-sm flex justify-center items-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl flex flex-col items-center animate-window-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="w-full flex items-center justify-between mb-3 px-2 text-amber-50 dark:text-[#FDEBA1]">
          <span className="text-sm sm:text-base font-medium">
            {image.title}{' '}
            <span className="opacity-70 font-mono text-xs sm:text-sm">
              ({currentIndex + 1}/{images.length})
            </span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="px-3 py-1 rounded-lg bg-slate-900/70 hover:bg-slate-900 text-amber-50 dark:text-[#FDEBA1] font-mono text-sm cursor-pointer transition-colors"
          >
            [ X ]
          </button>
        </div>

        {/* Image frame + prev/next controls */}
        <div className="relative w-full flex items-center justify-center">
          {images.length > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous artwork"
              className="absolute left-2 sm:left-3 z-10 w-10 h-10 rounded-full bg-slate-900/70 hover:bg-slate-900 text-amber-50 dark:text-[#FDEBA1] flex items-center justify-center text-xl cursor-pointer transition-colors"
            >
              ‹
            </button>
          )}

          <img
            src={image.src}
            alt={image.alt}
            className="max-w-full max-h-[78vh] object-contain rounded-xl shadow-2xl ring-2 ring-[#1DA4A4]/60 dark:ring-[#FDEBA1]/40"
          />

          {images.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next artwork"
              className="absolute right-2 sm:right-3 z-10 w-10 h-10 rounded-full bg-slate-900/70 hover:bg-slate-900 text-amber-50 dark:text-[#FDEBA1] flex items-center justify-center text-xl cursor-pointer transition-colors"
            >
              ›
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ImageModal;
