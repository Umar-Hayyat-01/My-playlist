import { useState, useRef, useEffect, useCallback } from 'react';

export interface YouTubePlayerState {
  isPlaying: boolean;
  isReady: boolean;
  currentTime: number;
  duration: number;
  progress: number; // 0-1
}

let apiLoadPromise: Promise<void> | null = null;

/** Loads the YouTube IFrame API script exactly once, however many players use it. */
function loadYouTubeApi(): Promise<void> {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (apiLoadPromise) return apiLoadPromise;

  apiLoadPromise = new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  });

  return apiLoadPromise;
}

/**
 * Drives a real YouTube-backed player for a given video ID.
 * `containerRef` should point at an empty DOM node the player can take over —
 * mount it small-but-visible (e.g. in the album-art slot) rather than hidden,
 * per YouTube's embed terms.
 */
export function useYouTubePlayer(
  containerRef: React.RefObject<HTMLDivElement | null>,
  videoId: string | null | undefined
) {
  const playerRef = useRef<YTPlayer | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastVideoIdRef = useRef<string | null | undefined>(null);
  const currentVideoIdRef = useRef<string | null | undefined>(videoId);
  useEffect(() => {
    currentVideoIdRef.current = videoId;
  }, [videoId]);

  const [state, setState] = useState<YouTubePlayerState>({
    isPlaying: false,
    isReady: false,
    currentTime: 0,
    duration: 0,
    progress: 0,
  });

  const clearPoll = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  }, []);

  const startPoll = useCallback(() => {
    clearPoll();
    pollRef.current = setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      const currentTime = player.getCurrentTime() || 0;
      const duration = player.getDuration() || 0;
      setState((prev) => ({
        ...prev,
        currentTime,
        duration,
        progress: duration ? currentTime / duration : 0,
      }));
    }, 400);
  }, [clearPoll]);

  // Create the player once the container exists.
  useEffect(() => {
    let cancelled = false;

    loadYouTubeApi().then(() => {
      if (cancelled || !containerRef.current || playerRef.current || !window.YT) return;

      playerRef.current = new window.YT.Player(containerRef.current, {
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: () => {
            setState((prev) => ({ ...prev, isReady: true }));
            // Load whatever song is actually current at the moment the player
            // finishes loading — not whichever one was current at mount time,
            // in case the user switched songs while the API script was loading.
            const id = currentVideoIdRef.current;
            if (id && playerRef.current) {
              lastVideoIdRef.current = id;
              playerRef.current.loadVideoById(id);
            }
          },
          onStateChange: (e) => {
            const YT = window.YT!;
            if (e.data === YT.PlayerState.PLAYING) {
              setState((prev) => ({ ...prev, isPlaying: true }));
              startPoll();
            } else if (e.data === YT.PlayerState.PAUSED) {
              setState((prev) => ({ ...prev, isPlaying: false }));
              clearPoll();
            } else if (e.data === YT.PlayerState.ENDED) {
              setState((prev) => ({ ...prev, isPlaying: false, currentTime: 0, progress: 0 }));
              clearPoll();
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
    };
    // Player is created once; videoId changes are handled by the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load a new video whenever the song changes (after the player is ready —
  // the very first video is loaded by onReady above).
  useEffect(() => {
    if (!videoId || videoId === lastVideoIdRef.current) return;
    const player = playerRef.current;
    if (!player || !state.isReady) return;

    lastVideoIdRef.current = videoId;
    setState((prev) => ({ ...prev, currentTime: 0, duration: 0, progress: 0 }));
    // loadVideoById both loads and starts playing, per the YouTube IFrame API.
    player.loadVideoById(videoId);
  }, [videoId, state.isReady]);

  useEffect(() => () => clearPoll(), [clearPoll]);

  const play = useCallback(() => {
    playerRef.current?.playVideo();
  }, []);

  const pause = useCallback(() => {
    playerRef.current?.pauseVideo();
  }, []);

  const toggle = useCallback(() => {
    if (state.isPlaying) pause();
    else play();
  }, [state.isPlaying, play, pause]);

  const seek = useCallback((seconds: number) => {
    playerRef.current?.seekTo(seconds, true);
    setState((prev) => ({
      ...prev,
      currentTime: seconds,
      progress: prev.duration ? seconds / prev.duration : 0,
    }));
  }, []);

  const setVolume = useCallback((vol: number) => {
    // vol is 0-1 in app terms; YouTube's API takes 0-100.
    playerRef.current?.setVolume(Math.round(vol * 100));
  }, []);

  return { state, play, pause, toggle, seek, setVolume };
}
