import React, { useEffect, useRef } from 'react';

export const ANTICA_BG_VIDEO_SRC = encodeURI(
  '/Animação_Fantasia_Arcana_Antica_…_c42470d6.mp4'
);

interface VideoBackgroundProps {
  onVideoReady?: () => void;
  startPlayback?: boolean;
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({
  onVideoReady,
  startPlayback = true,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const readyNotifiedRef = useRef(false);

  const notifyReady = () => {
    if (!readyNotifiedRef.current) {
      readyNotifiedRef.current = true;
      onVideoReady?.();
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.readyState >= 3) {
      notifyReady();
    }

    const handleVisibility = () => {
      if (!videoRef.current) return;
      if (document.hidden) {
        videoRef.current.pause();
      } else if (startPlayback) {
        videoRef.current.play().catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [startPlayback]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (startPlayback && !document.hidden) {
      video.play().catch(() => {});
    }
  }, [startPlayback]);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden bg-[#12161F] pointer-events-none select-none"
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        src={ANTICA_BG_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlayThrough={notifyReady}
        onLoadedData={notifyReady}
        onError={notifyReady}
        className="h-full w-full object-cover object-[35%_center] lg:object-[36%_center]"
      />

      {/* Measured contrast scrims so the right Login Card & bottom-left Slogan remain crisp while the rider & ANTICA title stay bright */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(12, 16, 24, 0.42) 0%, rgba(12, 16, 24, 0.08) 42%, rgba(12, 16, 24, 0.56) 76%, rgba(12, 16, 24, 0.84) 100%), linear-gradient(180deg, rgba(12, 16, 24, 0.25) 0%, rgba(12, 16, 24, 0) 28%, rgba(12, 16, 24, 0.28) 68%, rgba(12, 16, 24, 0.88) 100%)',
        }}
      />
    </div>
  );
};
