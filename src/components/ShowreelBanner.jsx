import { useEffect, useRef, useState } from 'react';
import still from '../assets/images/cs-banner.webp';

// Case Studies showreel. The source video is portrait (720 × 1280); in Figma it is rotated
// 90° clockwise to fill the 1820 × 1024 landscape card — same aspect ratio, so it fits exactly.
// The still frame sits underneath while the video loads (and replaces it for reduced motion).
export default function ShowreelBanner({ src = '/cs-showreel.mp4' }) {
  const [playVideo, setPlayVideo] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPlayVideo(!reduce.matches);
    const onChange = (e) => setPlayVideo(!e.matches);
    reduce.addEventListener('change', onChange);
    return () => reduce.removeEventListener('change', onChange);
  }, []);

  // React renders `muted` only as a property, not an attribute, and browsers block
  // autoplay of un-muted video — so mute and start it explicitly.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    v.play().catch(() => {
      /* autoplay refused (e.g. data-saver) — the still image stays visible */
    });
  }, [playVideo]);

  return (
    <div className="cs-banner">
      <img src={still} alt="Showcase of Blazin Code brand and campaign work" width="1820" height="1024" />
      {playVideo && (
        <video
          ref={videoRef}
          className="cs-banner__video"
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
