import React, { useEffect, useState } from 'react';

interface TypingTextProps {
  text: string;
  className?: string;
  cursorClassName?: string;
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseAfterTypeMs?: number;
  pauseAfterDeleteMs?: number;
}

export const TypingText: React.FC<TypingTextProps> = ({
  text,
  className = '',
  cursorClassName = 'bg-current',
  typingSpeedMs = 75,
  deletingSpeedMs = 42,
  pauseAfterTypeMs = 2400,
  pauseAfterDeleteMs = 450,
}) => {
  const [displayed, setDisplayed] = useState<string>(text);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setDisplayed(text);
        setIsDeleting(false);
      } else {
        setDisplayed('');
        setIsDeleting(false);
      }
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [text]);

  useEffect(() => {
    if (reducedMotion) return;

    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayed.length < text.length) {
        timer = setTimeout(() => {
          setDisplayed(text.slice(0, displayed.length + 1));
        }, typingSpeedMs);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseAfterTypeMs);
      }
    } else {
      if (displayed.length > 0) {
        timer = setTimeout(() => {
          setDisplayed(text.slice(0, displayed.length - 1));
        }, deletingSpeedMs);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(false);
        }, pauseAfterDeleteMs);
      }
    }

    return () => clearTimeout(timer);
  }, [
    displayed,
    isDeleting,
    text,
    typingSpeedMs,
    deletingSpeedMs,
    pauseAfterTypeMs,
    pauseAfterDeleteMs,
    reducedMotion,
  ]);

  return (
    <span className={`inline-grid items-center ${className}`} aria-label={text}>
      <span aria-hidden="true" className="invisible whitespace-pre col-start-1 row-start-1">
        {text}
        {!reducedMotion && <span className="inline-block w-[2px] ml-0.5" />}
      </span>
      <span className="inline-flex items-center col-start-1 row-start-1 whitespace-pre">
        <span>{displayed}</span>
        {!reducedMotion && (
          <span
            aria-hidden="true"
            className={`inline-block w-[2px] h-[1em] ml-0.5 animate-pulse ${cursorClassName}`}
          />
        )}
      </span>
    </span>
  );
};
