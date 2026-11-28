"use client";

import { useEffect, useRef, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Video from "yet-another-react-lightbox/plugins/video";
import "yet-another-react-lightbox/styles.css";
import Reveal from "./Reveal";
import styles from "./GalleryVideos.module.css";

export type GalleryVideo = {
  src: string;
  poster: string;
  title: string;
};

/** Portrait phone video: 576×1024. */
const W = 576;
const H = 1024;

/**
 * One tile: shows its poster, and plays muted on a loop only while it is on
 * screen, so a page of seven clips never downloads or decodes all of them at
 * once. With reduced motion requested it stays on the poster.
 */
function VideoTile({ video, onOpen }: { video: GalleryVideo; onOpen: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {
            /* autoplay refused (low-power mode): the poster stays */
          });
        } else {
          el.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <button
      type="button"
      className={`${styles.tile} hover`}
      onClick={onOpen}
      aria-label={`Play video: ${video.title}`}
    >
      <video
        ref={ref}
        className={styles.video}
        src={video.src}
        poster={video.poster}
        width={W}
        height={H}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />
      <span className={styles.shade} aria-hidden="true" />
      <span className={styles.play} aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M8 5.5v13l10.5-6.5z" />
        </svg>
      </span>
      <span className={styles.caption}>{video.title}</span>
    </button>
  );
}

export default function GalleryVideos({ videos }: { videos: readonly GalleryVideo[] }) {
  const [index, setIndex] = useState(-1);

  return (
    <>
      <div className="row g-4 justify-content-center">
        {videos.map((video, i) => (
          <div key={video.src} className="col-lg-3 col-md-4 col-6">
            <Reveal animation="fadeInUp" delay={(i % 4) * 0.1}>
              <VideoTile video={video} onOpen={() => setIndex(i)} />
            </Reveal>
          </div>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        plugins={[Video]}
        video={{ autoPlay: true, muted: true, loop: true, playsInline: true, controls: true }}
        slides={videos.map((v) => ({
          type: "video" as const,
          width: W,
          height: H,
          poster: v.poster,
          sources: [{ src: v.src, type: "video/mp4" }],
        }))}
      />
    </>
  );
}
