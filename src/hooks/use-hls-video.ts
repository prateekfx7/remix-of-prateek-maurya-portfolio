import { useEffect, useRef } from "react";
import Hls from "hls.js";

/**
 * Attaches an HLS stream to a video element, falling back to native HLS
 * playback (Safari) when hls.js is unsupported. Returns the video ref.
 */
export const useHlsVideo = (src: string) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      return () => hls.destroy();
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    }
  }, [src]);

  return videoRef;
};
