import React, { useCallback, useRef, useState } from 'react';

interface HoverZoomImageProps {
  src: string;
  alt: string;
  zoomScale?: number;
  fit?: 'contain' | 'cover';
  containerClassName?: string;
  imageClassName?: string;
  children?: React.ReactNode;
}

export const HoverZoomImage: React.FC<HoverZoomImageProps> = ({
  src,
  alt,
  zoomScale = 2.45,
  fit = 'contain',
  containerClassName = '',
  imageClassName = '',
  children,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const applyTransform = useCallback(
    (clientX: number, clientY: number) => {
      const container = containerRef.current;
      const img = imgRef.current;
      if (!container || !img) return;

      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const imgW = img.offsetWidth;
      const imgH = img.offsetHeight;
      if (imgW <= 0 || imgH <= 0) {
        img.style.transform = `translate3d(0px, 0px, 0) scale(${zoomScale})`;
        return;
      }

      const scaledW = imgW * zoomScale;
      const scaledH = imgH * zoomScale;
      const maxTx = Math.max(0, (scaledW - container.clientWidth) / 2);
      const maxTy = Math.max(0, (scaledH - container.clientHeight) / 2);

      // Comfort margin so corners/edges are effortless to inspect without leaving bounds
      const rawX = (clientX - rect.left) / rect.width;
      const rawY = (clientY - rect.top) / rect.height;
      const nx = Math.max(-1, Math.min(1, ((rawX - 0.08) / 0.84) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((rawY - 0.08) / 0.84) * 2 - 1));

      const tx = -nx * maxTx;
      const ty = -ny * maxTy;

      img.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${zoomScale})`;
    },
    [zoomScale]
  );

  const resetTransform = useCallback(() => {
    setIsZoomed(false);
    if (imgRef.current) {
      imgRef.current.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
    }
  }, []);

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === 'touch') return;
      setIsZoomed(true);
      applyTransform(e.clientX, e.clientY);
    },
    [applyTransform]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === 'touch') return;
      if (!isZoomed) {
        setIsZoomed(true);
      }
      applyTransform(e.clientX, e.clientY);
    },
    [applyTransform, isZoomed]
  );

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTransform}
      onPointerCancel={resetTransform}
      onClick={resetTransform}
      className={`relative overflow-hidden ${
        fit === 'contain' ? 'flex items-center justify-center' : ''
      } ${
        isZoomed
          ? 'cursor-zoom-in ring-2 ring-inset ring-[#0086BF] dark:ring-sky-400'
          : 'cursor-zoom-in'
      } ${containerClassName}`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        draggable={false}
        className={`will-change-transform select-none pointer-events-none origin-center motion-reduce:transition-none ${
          isZoomed
            ? 'transition-transform duration-100 ease-out'
            : 'transition-transform duration-250 ease-out'
        } ${
          fit === 'contain'
            ? 'max-h-60 max-w-full w-auto h-auto object-contain'
            : 'w-full h-full object-cover'
        } ${imageClassName}`}
      />
      {children}
    </div>
  );
};
