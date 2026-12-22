'use client';

import React, { ReactNode, useRef, useState, useEffect } from 'react';
import { useDraggable, useDndMonitor } from '@dnd-kit/core';

interface DragContainerBoxProps {
  id: string;
  title: string;
  onClose: () => void;
  onFocus: () => void;
  zIndex: number;
  isFocused: boolean;
  children?: ReactNode;
  initialPosition?: { x: number; y: number };
  maxWidthClass?: string;
}

export default function DragContainerBox({
  id,
  title,
  children,
  onClose,
  onFocus,
  zIndex,
  isFocused,
  initialPosition = { x: 40, y: 40 },
  maxWidthClass = 'md:w-[min(860px,calc(100vw-3rem))]',
}: DragContainerBoxProps) {
  const [position, setPosition] = useState(initialPosition);
  const [isMobile, setIsMobile] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkViewport = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      if (!mobile && boxRef.current) {
        const rect = boxRef.current.getBoundingClientRect();
        const maxX = Math.max(16, window.innerWidth - rect.width - 16);
        const maxY = Math.max(16, window.innerHeight - rect.height - 16);
        setPosition((prev) => ({
          x: Math.max(16, Math.min(prev.x, maxX)),
          y: Math.max(16, Math.min(prev.y, maxY)),
        }));
      }
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id,
      data: { id },
      disabled: isMobile,
    });

  useDndMonitor({
    onDragEnd(event) {
      if (event.active.id === id && event.delta && !isMobile) {
        setPosition((prev) => {
          const newX = prev.x + event.delta.x;
          const newY = prev.y + event.delta.y;

          const box = boxRef.current;
          if (!box) return { x: Math.max(16, newX), y: Math.max(16, newY) };

          const boxRect = box.getBoundingClientRect();
          const maxX = Math.max(16, window.innerWidth - boxRect.width - 16);
          const maxY = Math.max(
            16,
            window.innerHeight - Math.min(boxRect.height, 140) - 16
          );

          return {
            x: Math.max(16, Math.min(newX, maxX)),
            y: Math.max(16, Math.min(newY, maxY)),
          };
        });
      }
    },
  });

  const desktopStyle: React.CSSProperties = isMobile
    ? { zIndex }
    : {
        transform: transform
          ? `translate3d(${position.x + transform.x}px, ${position.y + transform.y}px, 0)`
          : `translate3d(${position.x}px, ${position.y}px, 0)`,
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex,
      };

  return (
    <div
      ref={(el) => {
        setNodeRef(el);
        boxRef.current = el;
      }}
      role="dialog"
      aria-label={`${title} window`}
      style={desktopStyle}
      onMouseDown={onFocus}
      onTouchStart={onFocus}
      className={`${
        isMobile
          ? 'fixed inset-x-3 top-14 bottom-4 flex flex-col'
          : `flex flex-col ${maxWidthClass} max-h-[calc(100dvh-4rem)]`
      } bg-[#D7F3FF] dark:bg-[#31466A] rounded-[22px] ring-[4px] ${
        isFocused
          ? 'ring-[#1DA4A4] dark:ring-[#FDEBA1]/90 shadow-2xl shadow-cyan-950/40 dark:shadow-black/60'
          : 'ring-[#1DA4A4]/80 dark:ring-[#1DA4A4]/80 shadow-xl shadow-cyan-950/25 dark:shadow-black/40'
      } overflow-hidden ${isDragging ? 'cursor-grabbing' : 'animate-window-pop'}`}
    >
      {/* Title bar / Drag handle */}
      <div className="relative flex items-center justify-between shrink-0 w-full h-[44px] px-4 bg-[#1DA4A4] dark:bg-[#173061] select-none">
        <div
          {...(isMobile ? {} : attributes)}
          {...(isMobile ? {} : listeners)}
          aria-label={isMobile ? undefined : `Drag ${title} window`}
          className={`flex-1 flex items-center h-full ${
            isMobile ? '' : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          <span className="text-amber-50 dark:text-[#FDEBA1] text-xl font-medium tracking-wide">
            {title}
          </span>
        </div>

        <button
          type="button"
          aria-label={`Close ${title} window`}
          className="ml-2 px-2 py-0.5 rounded-lg text-amber-50 dark:text-[#FDEBA1] text-lg font-mono font-semibold cursor-pointer transition-colors hover:bg-white/20 dark:hover:bg-[#FDEBA1]/15 focus-visible:outline-2 focus-visible:outline-amber-50"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          [ X ]
        </button>
      </div>

      {/* Scrollable window content */}
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-transparent p-4 sm:p-6 select-text">
        {children}
      </div>
    </div>
  );
}
