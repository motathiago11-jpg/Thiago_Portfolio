'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './project.module.css';

const isVideoUrl = (url) =>
  typeof url === 'string' && (/\.(mp4|mov|webm|ogg)(\?.*)?$/i.test(url) || url.includes('/video/upload/'));

const getCloudinaryMp4Fallback = (url) => {
  if (typeof url === 'string' && url.includes('res.cloudinary.com') && /\.mov(\?.*)?$/i.test(url)) {
    return url.replace(/\.mov(\?.*)?$/i, '.mp4$1');
  }
  return null;
};

export default function Carousel({ images, title, index }) {
  const trackRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const scrollLeft = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: -trackRef.current.offsetWidth, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: trackRef.current.offsetWidth, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (trackRef.current) {
      const scrollPos = trackRef.current.scrollLeft;
      const slideWidth = trackRef.current.offsetWidth;
      const newSlide = Math.round(scrollPos / slideWidth);
      if (newSlide !== currentSlide) {
        setCurrentSlide(newSlide);
      }
    }
  };

  return (
    <div className={styles.carouselContainer}>
      <button className={`${styles.carouselArrow} ${styles.arrowLeft}`} onClick={scrollLeft} aria-label="Anterior">
        <ChevronLeft size={24} />
      </button>
      
      <div className={styles.carouselTrack} ref={trackRef} onScroll={handleScroll}>
        {images.map((item, i) => {
          const isVideo = isVideoUrl(item);
          const mp4Fallback = isVideo ? getCloudinaryMp4Fallback(item) : null;

          return (
            <div key={i} className={styles.carouselSlide}>
              {isVideo ? (
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className={styles.carouselImage}
                >
                  {mp4Fallback && <source src={mp4Fallback} type="video/mp4" />}
                  <source src={item} />
                </video>
              ) : (
                <Image 
                  src={item} 
                  alt={`${title} carousel ${index} image ${i + 1}`} 
                  width={1080} 
                  height={1080} 
                  className={styles.carouselImage}
                  unoptimized
                />
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.carouselDots}>
        {images.map((_, i) => (
          <div 
            key={i} 
            className={`${styles.dot} ${i === currentSlide ? styles.dotActive : ''}`} 
          />
        ))}
      </div>

      <button className={`${styles.carouselArrow} ${styles.arrowRight}`} onClick={scrollRight} aria-label="Próximo">
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
