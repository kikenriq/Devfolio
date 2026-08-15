'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);
  const [mounted, setMounted] = useState(false);

  // ThemeScript already set the class before paint; sync React state to it.
  useEffect(() => {
    setIsLight(document.documentElement.classList.contains('light'));
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !isLight;
    document.documentElement.classList.toggle('light', next);
    localStorage.setItem('theme', next ? 'light' : 'dark');
    setIsLight(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      className="flex h-10 w-10 items-center justify-center rounded-full border bg-surface
                 text-ink transition-all duration-300 hover:border-accent hover:text-accent"
    >
      {/* Render a stable icon until mounted to avoid a hydration mismatch. */}
      <Icon name={mounted && isLight ? 'moon' : 'sun'} className="h-[18px] w-[18px]" />
    </button>
  );
}
