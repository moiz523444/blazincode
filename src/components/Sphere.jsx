import { useEffect, useRef, useState } from 'react';
import still from '../assets/images/sphere.png';
import { prefersReducedMotion } from '../premium/scroll';

// The 3D sphere used across the site: a 512×512, 4s looping video of the sphere turning
// (public/sphere.mp4). Its white background is cut away by a round mask (.sphere-video in
// premium.css) — mobile browsers ignore mix-blend-mode on <video>, which showed white squares.
// - shows the still image while loading and for reduced-motion users
// - only plays while on screen (saves CPU/battery)
export default function Sphere({ className = '', style }) {
  const ref = useRef(null);
  const [useVideo, setUseVideo] = useState(false);

  useEffect(() => {
    setUseVideo(!prefersReducedMotion());
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    // React sets `muted` only as a property; browsers need it muted to autoplay
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: '200px' },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [useVideo]);

  if (!useVideo) {
    return <img src={still} alt="" className={className} style={style} loading="lazy" aria-hidden="true" />;
  }
  return (
    <video
      ref={ref}
      className={`${className} sphere-video`}
      style={style}
      src="/sphere.mp4"
      poster={still}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-hidden="true"
      disablePictureInPicture
    />
  );
}
