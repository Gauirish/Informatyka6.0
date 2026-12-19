'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import {
  Play,
  Pause,
  LayoutGrid,
  GalleryHorizontal,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
} from 'lucide-react';

interface GalleryPhoto {
  id: number;
  src: string;
  alt: string;
  orientation: 'landscape' | 'portrait';
  width: number;
  height: number;
  tilt: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: 1, src: '/gallery/1.webp', alt: 'Informatyka 6.0 event moment 1', orientation: 'landscape', width: 1600, height: 1200, tilt: '-1.2deg' },
  { id: 2, src: '/gallery/2.webp', alt: 'Informatyka 6.0 event moment 2', orientation: 'landscape', width: 4000, height: 3000, tilt: '0.9deg' },
  { id: 3, src: '/gallery/3.webp', alt: 'Informatyka 6.0 event moment 3', orientation: 'landscape', width: 1600, height: 1200, tilt: '-0.6deg' },
  { id: 4, src: '/gallery/4.webp', alt: 'Informatyka 6.0 event moment 4', orientation: 'landscape', width: 1280, height: 960, tilt: '1.1deg' },
  { id: 5, src: '/gallery/5.webp', alt: 'Informatyka 6.0 event moment 5', orientation: 'landscape', width: 1600, height: 900, tilt: '-1deg' },
  { id: 6, src: '/gallery/6.webp', alt: 'Informatyka 6.0 event moment 6', orientation: 'portrait', width: 899, height: 1599, tilt: '1.3deg' },
  { id: 7, src: '/gallery/7.webp', alt: 'Informatyka 6.0 event moment 7', orientation: 'landscape', width: 1280, height: 960, tilt: '-0.8deg' },
  { id: 8, src: '/gallery/8.webp', alt: 'Informatyka 6.0 event moment 8', orientation: 'portrait', width: 2464, height: 3280, tilt: '0.7deg' },
  { id: 9, src: '/gallery/9.webp', alt: 'Informatyka 6.0 event moment 9', orientation: 'landscape', width: 1600, height: 1200, tilt: '-1.3deg' },
  { id: 10, src: '/gallery/10.webp', alt: 'Informatyka 6.0 event moment 10', orientation: 'landscape', width: 1440, height: 1080, tilt: '1deg' },
  { id: 11, src: '/gallery/11.webp', alt: 'Informatyka 6.0 event moment 11', orientation: 'landscape', width: 1600, height: 1200, tilt: '-0.5deg' },
  { id: 12, src: '/gallery/12.webp', alt: 'Informatyka 6.0 event moment 12', orientation: 'landscape', width: 1600, height: 900, tilt: '1.2deg' },
  { id: 13, src: '/gallery/13.webp', alt: 'Informatyka 6.0 event moment 13', orientation: 'landscape', width: 1040, height: 585, tilt: '-0.9deg' },
  { id: 14, src: '/gallery/14.webp', alt: 'Informatyka 6.0 event moment 14', orientation: 'portrait', width: 336, height: 554, tilt: '0.8deg' },
  { id: 15, src: '/gallery/15.webp', alt: 'Informatyka 6.0 event moment 15', orientation: 'landscape', width: 4080, height: 2296, tilt: '-1.1deg' },
  { id: 16, src: '/gallery/16.webp', alt: 'Informatyka 6.0 event moment 16', orientation: 'landscape', width: 1280, height: 890, tilt: '1.3deg' },
  { id: 17, src: '/gallery/17.webp', alt: 'Informatyka 6.0 event moment 17', orientation: 'landscape', width: 1600, height: 1204, tilt: '-0.7deg' },
  { id: 18, src: '/gallery/18.webp', alt: 'Informatyka 6.0 event moment 18', orientation: 'landscape', width: 1280, height: 961, tilt: '1deg' },
  { id: 19, src: '/gallery/19.webp', alt: 'Informatyka 6.0 event moment 19', orientation: 'landscape', width: 1280, height: 961, tilt: '-1.2deg' },
  { id: 20, src: '/gallery/20.webp', alt: 'Informatyka 6.0 event moment 20', orientation: 'landscape', width: 1152, height: 519, tilt: '0.6deg' },
  { id: 21, src: '/gallery/21.webp', alt: 'Informatyka 6.0 event moment 21', orientation: 'landscape', width: 1600, height: 1200, tilt: '-0.9deg' },
  { id: 22, src: '/gallery/22.webp', alt: 'Informatyka 6.0 event moment 22', orientation: 'landscape', width: 1600, height: 1200, tilt: '1.1deg' },
];

const ROW_ONE = GALLERY_PHOTOS.slice(0, 11);
const ROW_TWO = GALLERY_PHOTOS.slice(11);

const GALLERY_TAGS = [
  'Talk sessions',
  'Workshops',
  'Competitions',
  'Ideathons',
  'Tech Savvy',
];

export default function EventGallery() {
  const [viewMode, setViewMode] = useState<'marquee' | 'grid'>('marquee');
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Scroll-triggered reveal
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return;

    if (!('IntersectionObserver' in window)) {
      const frame = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  }, []);

  // Keyboard navigation & body scroll lock while lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  // Keep active thumbnail centered in view
  useEffect(() => {
    if (activeIndex === null) return;
    const thumb = thumbRefs.current[activeIndex];
    if (thumb) {
      thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  const renderMarqueeCard = (photo: GalleryPhoto, duplicateKey: string) => {
    const index = photo.id - 1;
    return (
      <button
        key={duplicateKey}
        type="button"
        className={`gallery-film-card ${photo.orientation === 'portrait' ? 'is-portrait' : 'is-landscape'}`}
        style={{ '--card-tilt': photo.tilt } as React.CSSProperties}
        onClick={() => setActiveIndex(index)}
        aria-label={`View photo ${photo.id} of ${GALLERY_PHOTOS.length}`}
      >
        <div className="gallery-film-image-wrap">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={photo.orientation === 'portrait' ? '220px' : '340px'}
            className="gallery-film-image"
          />
        </div>
        <div className="gallery-card-overlay">
          <span className="gallery-frame-index">
            {String(photo.id).padStart(2, '0')} / {GALLERY_PHOTOS.length}
          </span>
          <span className="gallery-expand-chip">
            <Maximize2 size={14} />
          </span>
        </div>
      </button>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className={`gallery-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="gallery-header">
        <span className="stats-badge">Moments Captured</span>
        <h2 className="stats-title">Event Gallery</h2>
        <p className="stats-subtitle">
          Snapshots of innovation, collaboration, and community spirit across Kerala.
        </p>
        <div className="gallery-tags-row" role="list" aria-label="Event categories">
          {GALLERY_TAGS.map((tag, idx) => (
            <span
              key={tag}
              role="listitem"
              className="gallery-tag-pill"
              style={{ animationDelay: `${0.12 + idx * 0.06}s` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {viewMode === 'marquee' ? (
        <div className={`gallery-marquee-shell ${isPaused ? 'is-paused' : ''}`}>
          {/* Row 1: drifts left */}
          <div className="gallery-marquee-row">
            <div className="gallery-marquee-track track-left">
              {ROW_ONE.map((photo) => renderMarqueeCard(photo, `r1-a-${photo.id}`))}
              {ROW_ONE.map((photo) => renderMarqueeCard(photo, `r1-b-${photo.id}`))}
            </div>
          </div>

          {/* Row 2: drifts right */}
          <div className="gallery-marquee-row">
            <div className="gallery-marquee-track track-right">
              {ROW_TWO.map((photo) => renderMarqueeCard(photo, `r2-a-${photo.id}`))}
              {ROW_TWO.map((photo) => renderMarqueeCard(photo, `r2-b-${photo.id}`))}
            </div>
          </div>
        </div>
      ) : (
        <div className="gallery-grid-container">
          <div className="gallery-masonry-grid">
            {GALLERY_PHOTOS.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                className="gallery-grid-item"
                style={{
                  animationDelay: `${Math.min(index * 0.035, 0.55)}s`,
                  aspectRatio: `${photo.width} / ${photo.height}`,
                }}
                onClick={() => setActiveIndex(index)}
                aria-label={`View photo ${photo.id} of ${GALLERY_PHOTOS.length}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 600px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="gallery-grid-image"
                />
                <div className="gallery-card-overlay">
                  <span className="gallery-frame-index">
                    {String(photo.id).padStart(2, '0')} / {GALLERY_PHOTOS.length}
                  </span>
                  <span className="gallery-expand-chip">
                    <Maximize2 size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Controls */}
      <div className="gallery-controls">
        {viewMode === 'marquee' && (
          <button
            type="button"
            className="gallery-control-btn"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume gallery reel' : 'Pause gallery reel'}
          >
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
            <span>{isPaused ? 'Resume Reel' : 'Pause Reel'}</span>
          </button>
        )}

        <button
          type="button"
          className="gallery-control-btn primary"
          onClick={() => setViewMode((prev) => (prev === 'marquee' ? 'grid' : 'marquee'))}
        >
          {viewMode === 'marquee' ? <LayoutGrid size={16} /> : <GalleryHorizontal size={16} />}
          <span>
            {viewMode === 'marquee' ? `View All (${GALLERY_PHOTOS.length})` : 'Filmstrip View'}
          </span>
        </button>
      </div>

      {/* Full-Screen Lightbox rendered in a portal to escape parent stacking contexts */}
      {activePhoto &&
        activeIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Photo ${activePhoto.id} of ${GALLERY_PHOTOS.length}`}
            onClick={closeLightbox}
          >
            <div className="gallery-lightbox-topbar" onClick={(e) => e.stopPropagation()}>
              <span className="gallery-lightbox-counter">
                {String(activePhoto.id).padStart(2, '0')} / {GALLERY_PHOTOS.length}
              </span>
              <button
                type="button"
                className="gallery-lightbox-close"
                onClick={(e) => {
                  e.stopPropagation();
                  closeLightbox();
                }}
                aria-label="Close lightbox"
              >
                <X size={22} />
              </button>
            </div>

            <button
              type="button"
              className="gallery-lightbox-nav prev"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={28} />
            </button>

            <div
              key={activePhoto.id}
              className="gallery-lightbox-stage"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="90vw"
                priority
                className="gallery-lightbox-image"
              />
            </div>

            <button
              type="button"
              className="gallery-lightbox-nav next"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
            >
              <ChevronRight size={28} />
            </button>

            <div className="gallery-lightbox-thumbs" onClick={(e) => e.stopPropagation()}>
              {GALLERY_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  className={`gallery-thumb-btn ${idx === activeIndex ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Jump to photo ${photo.id}`}
                >
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="72px"
                    className="gallery-thumb-image"
                  />
                </button>
              ))}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
