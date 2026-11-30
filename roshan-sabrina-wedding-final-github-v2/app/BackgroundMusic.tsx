"use client";

import { useEffect, useRef, useState } from "react";

const BACKGROUND_MUSIC = "/media/background-music.mp3";
const FEATURE_VIDEO = "/media/our-song.mp4";

export function BackgroundMusic({
  showSong = true,
  volume = 0.14,
  source = BACKGROUND_MUSIC,
  startOnInvitationOpen = false,
}: { showSong?: boolean; volume?: number; source?: string; startOnInvitationOpen?: boolean }) {
  const [videoOpen, setVideoOpen] = useState(false);
  const [ambientMuted, setAmbientMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const playbackRequested = useRef(false);
  const mutedRef = useRef(false);
  const openedAt = useRef(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoPanelRef = useRef<HTMLDivElement>(null);

  function startAmbientMusic() {
    const audio = audioRef.current;
    if (!audio || mutedRef.current || videoRef.current && !videoRef.current.paused) return;
    playbackRequested.current = true;
    audio.volume = volume;
    void audio.play().catch(() => {
      // Browsers can require the guest's first interaction before sound starts.
    });
  }

  function toggleAmbientMute() {
    // Ignore a click carried over while the opening overlay disappears.
    if (performance.now() - openedAt.current < 500) return;
    const nextMuted = !ambientMuted;
    mutedRef.current = nextMuted;
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
    setAmbientMuted(nextMuted);
    if (!nextMuted && !videoOpen) {
      startAmbientMusic();
    }
  }

  function openFeatureVideo() {
    const panel = videoPanelRef.current;
    const video = videoRef.current;

    audioRef.current?.pause();
    panel?.classList.add("is-open");
    setVideoOpen(true);

    if (video) {
      video.currentTime = 0;
      void video.play();
    }

    void panel?.requestFullscreen?.().catch(() => {
      // The fixed full-screen overlay remains available when browser fullscreen
      // is unavailable or disabled.
    });
  }

  function closeFeatureVideo() {
    videoRef.current?.pause();
    videoPanelRef.current?.classList.remove("is-open");
    setVideoOpen(false);

    if (document.fullscreenElement === videoPanelRef.current) {
      void document.exitFullscreen();
    }

    startAmbientMusic();
  }

  useEffect(() => {
    // The custom event runs synchronously within the Open invitation click,
    // retaining the browser's user activation for audible playback on phones.
    const openInvitation = () => {
      openedAt.current = performance.now();
      mutedRef.current = false;
      setAmbientMuted(false);
      if (audioRef.current) audioRef.current.muted = false;
      startAmbientMusic();
    };
    window.addEventListener("invitation:open", openInvitation);

    const retryAmbientAfterGesture = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(".music-controls")) return;
      if (startOnInvitationOpen && document.querySelector(".scene-envelope")) return;
      if (audioRef.current?.paused && !mutedRef.current) startAmbientMusic();
    };

    if (!startOnInvitationOpen) {
      startAmbientMusic();
    }
    window.addEventListener("click", retryAmbientAfterGesture, true);
    window.addEventListener("keydown", retryAmbientAfterGesture, true);
    return () => {
      window.removeEventListener("invitation:open", openInvitation);
      window.removeEventListener("click", retryAmbientAfterGesture, true);
      window.removeEventListener("keydown", retryAmbientAfterGesture, true);
    };
  }, [startOnInvitationOpen]);
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (videoOpen && document.fullscreenElement !== videoPanelRef.current) {
        videoRef.current?.pause();
        videoPanelRef.current?.classList.remove("is-open");
        setVideoOpen(false);
        startAmbientMusic();
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, [videoOpen]);

  return (
    <>
      <audio
        ref={audioRef}
        data-invitation-music
        playsInline
        src={source}
        autoPlay={!startOnInvitationOpen}
        loop
        muted={ambientMuted}
        preload="auto"
        onCanPlay={() => {
          if (!startOnInvitationOpen || playbackRequested.current) startAmbientMusic();
        }}
      />

      <div className="music-controls">
        <button
          className="music-mute"
          type="button"
          onClick={toggleAmbientMute}
          aria-pressed={ambientMuted}
        >
          {ambientMuted ? "Unmute music" : "Mute music"}
        </button>
        {showSong && <button
          className="music-toggle"
          type="button"
          onClick={openFeatureVideo}
          aria-haspopup="dialog"
        >
          <span aria-hidden="true">▶</span>
          Play our song
        </button>}
      </div>

      {showSong && <div
        ref={videoPanelRef}
        className={`video-modal ${videoOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Our wedding song video"
      >
        <button
          className="video-modal__close"
          type="button"
          onClick={closeFeatureVideo}
        >
          Close video ✕
        </button>
        <video
          ref={videoRef}
          src={FEATURE_VIDEO}
          controls
          playsInline
          preload="auto"
          onEnded={closeFeatureVideo}
        />
      </div>}
    </>
  );
}
