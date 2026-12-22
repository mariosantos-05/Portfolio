'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useTheme } from 'next-themes';
import ContainerBox from '@/components/container';
import Button from '@/components/Button';
import DragContainerBox from '@/components/DragContainerBox';
import About from '@/Windows/About';
import Work from '@/Windows/Work';
import Contact from '@/Windows/Contact';
import Gallery, { GALLERY_IMAGES } from '@/Windows/Gallery';
import ImageModal from '@/components/ImageModal';

type WindowId = 'about' | 'work' | 'contact' | 'gallery';

interface WindowConfig {
  id: WindowId;
  title: string;
  label: string;
  lightIcon: string;
  darkIcon: string;
  defaultWidth: number;
  maxWidthClass: string;
}

const WINDOWS: WindowConfig[] = [
  {
    id: 'about',
    title: 'About',
    label: 'about',
    lightIcon: '/buttons/about.svg',
    darkIcon: '/buttons/aboutDark.svg',
    defaultWidth: 820,
    maxWidthClass: 'md:w-[min(820px,calc(100vw-3rem))]',
  },
  {
    id: 'work',
    title: 'Work',
    label: 'work',
    lightIcon: '/buttons/work.svg',
    darkIcon: '/buttons/workDark.svg',
    defaultWidth: 860,
    maxWidthClass: 'md:w-[min(860px,calc(100vw-3rem))]',
  },
  {
    id: 'contact',
    title: 'Contact',
    label: 'contact',
    lightIcon: '/buttons/contact.svg',
    darkIcon: '/buttons/contactDark.svg',
    defaultWidth: 620,
    maxWidthClass: 'md:w-[min(620px,calc(100vw-3rem))]',
  },
  {
    id: 'gallery',
    title: 'Gallery',
    label: 'gallery',
    lightIcon: '/buttons/gallery.svg',
    darkIcon: '/buttons/galleryDark.svg',
    defaultWidth: 840,
    maxWidthClass: 'md:w-[min(840px,calc(100vw-3rem))]',
  },
];

const WINDOW_MAP = Object.fromEntries(WINDOWS.map((w) => [w.id, w])) as Record<
  WindowId,
  WindowConfig
>;

export default function Home() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Ordered stack of open windows: last element is focused / on top
  const [openWindows, setOpenWindows] = useState<WindowId[]>([]);
  const [initialPositions, setInitialPositions] = useState<
    Partial<Record<WindowId, { x: number; y: number }>>
  >({});
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 4 },
    })
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === 'dark';

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  const focusWindow = useCallback((id: WindowId) => {
    setOpenWindows((prev) => {
      if (prev[prev.length - 1] === id) return prev;
      return [...prev.filter((item) => item !== id), id];
    });
  }, []);

  const openWindow = useCallback((id: WindowId) => {
    setOpenWindows((prev) => {
      if (prev.includes(id)) {
        return [...prev.filter((item) => item !== id), id];
      }

      if (typeof window !== 'undefined') {
        const cfg = WINDOW_MAP[id];
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const winWidth = Math.min(cfg.defaultWidth, vw - 48);
        const estimatedHeight = Math.min(580, vh - 80);
        const cascade = prev.length * 26;

        const baseX = Math.max(24, (vw - winWidth) / 2);
        const baseY = Math.max(24, (vh - estimatedHeight) / 2);
        const maxX = Math.max(24, vw - winWidth - 24);
        const maxY = Math.max(24, vh - estimatedHeight - 24);

        const pos = {
          x: Math.round(Math.min(baseX + cascade, maxX)),
          y: Math.round(Math.min(baseY + cascade, maxY)),
        };

        setInitialPositions((positions) => ({ ...positions, [id]: pos }));
      }

      return [...prev, id];
    });
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    setOpenWindows((prev) => prev.filter((item) => item !== id));
    if (id === 'gallery') {
      setSelectedImageIndex(null);
    }
  }, []);

  // Close topmost window on Escape (when image modal is not open)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (selectedImageIndex !== null) return;
      setOpenWindows((prev) => (prev.length > 0 ? prev.slice(0, -1) : prev));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedImageIndex]);

  const focusedWindow = openWindows[openWindows.length - 1] ?? null;

  return (
    <DndContext sensors={sensors}>
      <div className="relative h-dvh w-full overflow-hidden select-none">
        {/* Painterly sky / starry night background layers */}
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-[url('/background.webp')] dark:bg-[url('/backgroundDark.webp')] bg-cover bg-center z-0 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-[url('/nuvens.webp')] dark:bg-[url('/stars.png')] bg-cover bg-center z-[2] pointer-events-none opacity-95"
        />
        <div
          aria-hidden="true"
          className="fixed inset-4 sm:inset-6 z-[3] pointer-events-none bg-no-repeat bg-center bg-contain hidden dark:block opacity-90"
          style={{ backgroundImage: `url('/Group 3.svg')` }}
        />
        <div
          aria-hidden="true"
          className="fixed inset-4 sm:inset-6 z-[3] pointer-events-none bg-no-repeat bg-center bg-contain block dark:hidden opacity-90"
          style={{ backgroundImage: `url('/Group 2.svg')` }}
        />

        {/* Sun / Moon theme toggle — clearly visible & clickable in top-left */}
        <div className="fixed top-3 left-3 sm:top-5 sm:left-6 z-30">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="group relative flex items-center justify-center p-1 rounded-full cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DA4A4] dark:focus-visible:outline-[#FDEBA1]"
          >
            {/* Light mode sun + decorative cloud */}
            <span className="relative block dark:hidden w-20 h-20 sm:w-32 sm:h-32 md:w-40 md:h-40">
              <Image
                src="/buttons/sun.svg"
                alt="Sun — switch to dark mode"
                fill
                sizes="(max-width: 640px) 80px, 160px"
                className="object-contain drop-shadow-md transition-transform duration-500 group-hover:rotate-12"
                priority
              />
              <Image
                src="/cloud.svg"
                alt=""
                width={150}
                height={40}
                className="hidden sm:block absolute -bottom-2 -right-6 w-28 md:w-36 h-auto pointer-events-none"
              />
            </span>

            {/* Dark mode crescent moon */}
            <span className="relative hidden dark:block w-16 h-16 sm:w-28 sm:h-28 md:w-36 md:h-36">
              <Image
                src="/buttons/moon.png"
                alt="Moon — switch to light mode"
                fill
                sizes="(max-width: 640px) 64px, 144px"
                className="object-contain drop-shadow-md transition-transform duration-300 group-hover:-rotate-6"
                priority
              />
            </span>
          </button>
        </div>

        {/* Centered Home Desktop Card */}
        <main className="relative z-20 h-full w-full flex flex-col items-center justify-center px-4 py-10 sm:py-12">
          <ContainerBox name="Home">
            <div className="flex flex-col items-center text-center">
              <h1 className="sr-only">Mario Santos — Interactive Portfolio</h1>

              <div className="w-full max-w-[280px] sm:max-w-[400px] my-1 sm:my-2 pointer-events-none">
                <Image
                  className="block dark:hidden w-full h-auto"
                  src="/mario Here.svg"
                  alt="Mario here"
                  width={498}
                  height={129}
                  priority
                />
                <Image
                  className="hidden dark:block w-full h-auto"
                  src="/mario HereDark.svg"
                  alt="Mario here"
                  width={498}
                  height={129}
                  priority
                />
              </div>

              <p className="text-sm sm:text-base font-medium text-[#0E7C7B] dark:text-[#C5D8F7] max-w-md mb-4 sm:mb-6">
                Computer Engineering @ UnB · Software Engineering, AI/ML &amp;
                Autonomous Robotics
              </p>

              <nav
                aria-label="Portfolio sections"
                className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 justify-items-center"
              >
                {WINDOWS.map((win) => (
                  <Button
                    key={win.id}
                    lightIconSrc={win.lightIcon}
                    darkIconSrc={win.darkIcon}
                    label={win.label}
                    isActive={openWindows.includes(win.id)}
                    onClick={() => openWindow(win.id)}
                  />
                ))}
              </nav>
            </div>
          </ContainerBox>
        </main>

        {/* Floating Draggable / Responsive Windows */}
        {openWindows.map((id, index) => {
          const cfg = WINDOW_MAP[id];
          const isFocused = id === focusedWindow;
          const zIndex = 50 + index;

          return (
            <DragContainerBox
              key={id}
              id={id}
              title={cfg.title}
              zIndex={zIndex}
              isFocused={isFocused}
              initialPosition={initialPositions[id]}
              maxWidthClass={cfg.maxWidthClass}
              onFocus={() => focusWindow(id)}
              onClose={() => closeWindow(id)}
            >
              {id === 'about' && <About />}
              {id === 'work' && <Work />}
              {id === 'contact' && <Contact />}
              {id === 'gallery' && (
                <Gallery onImageClick={setSelectedImageIndex} />
              )}
            </DragContainerBox>
          );
        })}

        {/* Full-screen Gallery Lightbox */}
        {selectedImageIndex !== null && (
          <ImageModal
            images={GALLERY_IMAGES}
            currentIndex={selectedImageIndex}
            onClose={() => setSelectedImageIndex(null)}
            onNavigate={setSelectedImageIndex}
          />
        )}
      </div>
    </DndContext>
  );
}
