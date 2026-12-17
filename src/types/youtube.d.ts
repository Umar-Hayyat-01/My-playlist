// Minimal ambient typings for the parts of the YouTube IFrame Player API we use.
// Full types aren't published by Google, so we declare just what useYouTubePlayer.ts needs.

export {};

declare global {
  interface YTPlayerEvent {
    target: YTPlayer;
    data: number;
  }

  interface YTPlayerVars {
    autoplay?: 0 | 1;
    controls?: 0 | 1;
    disablekb?: 0 | 1;
    fs?: 0 | 1;
    modestbranding?: 0 | 1;
    playsinline?: 0 | 1;
    rel?: 0 | 1;
    origin?: string;
  }

  interface YTPlayerOptions {
    videoId?: string;
    width?: number | string;
    height?: number | string;
    playerVars?: YTPlayerVars;
    events?: {
      onReady?: (e: YTPlayerEvent) => void;
      onStateChange?: (e: YTPlayerEvent) => void;
      onError?: (e: YTPlayerEvent) => void;
    };
  }

  interface YTPlayer {
    playVideo(): void;
    pauseVideo(): void;
    stopVideo(): void;
    seekTo(seconds: number, allowSeekAhead: boolean): void;
    loadVideoById(videoId: string): void;
    cueVideoById(videoId: string): void;
    getCurrentTime(): number;
    getDuration(): number;
    setVolume(volume: number): void;
    getVolume(): number;
    mute(): void;
    unMute(): void;
    destroy(): void;
  }

  interface Window {
    YT?: {
      Player: new (elementId: string | HTMLElement, options: YTPlayerOptions) => YTPlayer;
      PlayerState: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}
