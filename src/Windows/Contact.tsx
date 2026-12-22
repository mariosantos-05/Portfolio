'use client';

import Image from 'next/image';
import React, { useState } from 'react';

const EMAIL = 'marioaugustov.s2@gmail.com';

const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="space-y-6 text-slate-900 dark:text-[#EEF4FF]">
      {/* Profile header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5">
        <div className="relative w-24 h-24 shrink-0 rounded-full overflow-hidden ring-[3px] ring-[#1DA4A4] dark:ring-[#FDEBA1]/80 shadow-md">
          <Image
            src="/profile.webp"
            alt="Portrait of Mario Santos"
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>

        <div className="text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#FDEBA1]">
            Let&apos;s get in touch
          </h2>
          <p className="mt-1 text-sm sm:text-base text-[#0E7C7B] dark:text-[#9BE4E4] font-medium">
            Brasília, Brazil · Open to remote internships &amp; collaborations
          </p>
          <p className="mt-2 text-sm sm:text-base text-slate-700 dark:text-[#D5E3FA] leading-relaxed">
            Interested in software engineering, AI/ML, autonomous robotics, or
            creative tech? Feel free to reach out by email or connect on GitHub
            and LinkedIn.
          </p>
        </div>
      </div>

      <div className="h-px bg-[#1DA4A4]/40 dark:bg-[#FDEBA1]/30" />

      {/* Direct contact links */}
      <div className="grid grid-cols-1 gap-3">
        {/* Email with copy button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-white/70 dark:bg-[#233554]/90 border border-[#1DA4A4]/30 dark:border-[#FDEBA1]/25">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0E7C7B] dark:text-[#9BE4E4]">
              Email
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="text-base sm:text-lg font-medium text-slate-900 dark:text-[#FDEBA1] hover:underline break-all"
            >
              {EMAIL}
            </a>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-3.5 py-1.5 rounded-lg text-sm font-medium bg-[#1DA4A4] hover:bg-[#168A8A] text-white dark:bg-[#FDEBA1] dark:hover:bg-[#f7de7a] dark:text-[#173061] cursor-pointer transition-colors"
            >
              {copied ? 'Copied!' : 'Copy email'}
            </button>
            <a
              href={`mailto:${EMAIL}`}
              className="px-3.5 py-1.5 rounded-lg text-sm font-medium border border-[#1DA4A4] text-[#0E7C7B] hover:bg-[#1DA4A4]/10 dark:border-[#FDEBA1]/60 dark:text-[#FDEBA1] dark:hover:bg-[#FDEBA1]/10 transition-colors"
            >
              Send mail
            </a>
          </div>
        </div>

        {/* LinkedIn & GitHub */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href="https://www.linkedin.com/in/santos-mario/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-4 rounded-xl bg-white/70 dark:bg-[#233554]/90 border border-[#1DA4A4]/30 dark:border-[#FDEBA1]/25 hover:border-[#1DA4A4] dark:hover:border-[#FDEBA1] transition-colors"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0E7C7B] dark:text-[#9BE4E4]">
                LinkedIn
              </p>
              <p className="text-base font-medium text-slate-900 dark:text-[#FDEBA1] group-hover:underline">
                in/santos-mario
              </p>
            </div>
            <span
              aria-hidden="true"
              className="text-lg text-[#1DA4A4] dark:text-[#FDEBA1] transition-transform group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>

          <a
            href="https://github.com/mariosantos-05"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-4 rounded-xl bg-white/70 dark:bg-[#233554]/90 border border-[#1DA4A4]/30 dark:border-[#FDEBA1]/25 hover:border-[#1DA4A4] dark:hover:border-[#FDEBA1] transition-colors"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0E7C7B] dark:text-[#9BE4E4]">
                GitHub
              </p>
              <p className="text-base font-medium text-slate-900 dark:text-[#FDEBA1] group-hover:underline">
                @mariosantos-05
              </p>
            </div>
            <span
              aria-hidden="true"
              className="text-lg text-[#1DA4A4] dark:text-[#FDEBA1] transition-transform group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
