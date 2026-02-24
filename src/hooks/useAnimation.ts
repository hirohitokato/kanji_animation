import { useState, useEffect, useRef, useCallback } from 'react';

const ANIMATION_DURATION_MS = 3000;

export function useAnimation() {
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const startProgressRef = useRef(0);
  const targetProgressRef = useRef(1.0);

  const tickRef = useRef<((timestamp: number) => void) | null>(null);

  const stop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    startTimeRef.current = null;
  }, []);

  const tick = useCallback((timestamp: number) => {
    if (startTimeRef.current === null) {
      startTimeRef.current = timestamp;
    }
    const elapsed = timestamp - startTimeRef.current;
    const target = targetProgressRef.current;
    const remaining = target - startProgressRef.current;
    const duration = remaining * ANIMATION_DURATION_MS;
    const newProgress = Math.min(startProgressRef.current + elapsed / ANIMATION_DURATION_MS, target);

    setProgress(newProgress);

    if (newProgress < target && elapsed < duration) {
      rafRef.current = requestAnimationFrame(tickRef.current!);
    } else {
      setProgress(target);
      setIsPlaying(false);
      rafRef.current = null;
      startTimeRef.current = null;
    }
  }, []);

  useEffect(() => {
    tickRef.current = tick;
  }, [tick]);

  const play = useCallback((currentProgress: number, target: number = 1.0) => {
    stop();
    targetProgressRef.current = target;
    if (currentProgress >= target) {
      // 終端（または target 超過）の場合は先頭から再生
      startProgressRef.current = 0;
      targetProgressRef.current = 1.0;
      setProgress(0);
    } else {
      startProgressRef.current = currentProgress;
    }
    setIsPlaying(true);
    rafRef.current = requestAnimationFrame(tick);
  }, [stop, tick]);

  const pause = useCallback(() => {
    stop();
    setIsPlaying(false);
  }, [stop]);

  const reset = useCallback(() => {
    stop();
    setProgress(0);
    setIsPlaying(false);
  }, [stop]);

  const seek = useCallback((value: number) => {
    stop();
    setIsPlaying(false);
    const clamped = Math.max(0, Math.min(1, value));
    setProgress(clamped);
    // シーク後は終端まで再生
    targetProgressRef.current = 1.0;
  }, [stop]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play(progress);
    }
  }, [isPlaying, pause, play, progress]);

  // クリーンアップ
  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return { progress, isPlaying, setProgress: seek, togglePlay, reset, play };
}
