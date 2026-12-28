"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuX } from "react-icons/lu";
import type { Photo } from "./photos";

export function Gallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const multiple = photos.length > 1;

  function move(delta: number) {
    setIndex((current) => (current + delta + photos.length) % photos.length);
  }

  return (
    <>
      <div className="gallery">
        {photos.map((item, i) => (
          <button type="button" key={item.file} aria-haspopup="dialog"
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}>
            <Image src={`./photos/${item.file}`} width={640} height={480} alt={item.alt} />
            {item.caption && <span>{item.caption}</span>}
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="viewer" aria-label="Life in Photos"
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onTouchStart={({ touches }) => {
          start.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
        }}
        onTouchEnd={({ changedTouches }) => {
          if (!start.current) return;
          const dx = changedTouches[0].clientX - start.current.x;
          const dy = changedTouches[0].clientY - start.current.y;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
          start.current = null;
        }}>
        <button type="button" className="close" onClick={() => dialog.current?.close()} aria-label="Close photo">
          <LuX aria-hidden="true" />
        </button>
        <figure>
          <Image key={photo.file} src={`./photos/${photo.file}`} loading="eager" alt={photo.alt}
            width={1600} height={1200} />
          <figcaption aria-live="polite">
            {photo.caption ?? photo.alt}
            {multiple && <span>{index + 1} / {photos.length}</span>}
          </figcaption>
        </figure>
        {multiple && (
          <>
            <button type="button" className="previous" onClick={() => move(-1)} aria-label="Previous photo">
              <LuChevronLeft aria-hidden="true" />
            </button>
            <button type="button" className="next" onClick={() => move(1)} aria-label="Next photo">
              <LuChevronRight aria-hidden="true" />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
