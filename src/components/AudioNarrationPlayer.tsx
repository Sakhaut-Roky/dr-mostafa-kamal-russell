"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { Play, Pause, Square, Volume2, Headphones } from "lucide-react";
import type { Language } from "@/context/SiteContext";

interface AudioNarrationPlayerProps {
  title: string;
  paragraphs: string[];
  durationLabel: string;
  lang: Language;
}

const SPEEDS = [0.85, 1.0, 1.15, 1.3];

export function AudioNarrationPlayer({
  title,
  paragraphs,
  durationLabel,
  lang,
}: AudioNarrationPlayerProps) {
  const [status, setStatus] = useState<"idle" | "playing" | "paused">("idle");
  const [speed, setSpeed] = useState<number>(1.0);
  const [chunkIndex, setChunkIndex] = useState<number>(0);
  const [guidedFallback, setGuidedFallback] = useState<boolean>(false);
  const activeRef = useRef<boolean>(false);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const chunks = useMemo(() => [title, ...paragraphs].filter(Boolean), [title, paragraphs]);

  const clearTimers = () => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      activeRef.current = false;
      clearTimers();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const runGuidedFallback = (idx: number, rate: number) => {
    clearTimers();
    if (!activeRef.current) return;
    if (idx >= chunks.length) {
      activeRef.current = false;
      setStatus("idle");
      setChunkIndex(0);
      return;
    }
    setGuidedFallback(true);
    const words = Math.max(8, chunks[idx].split(/\s+/).length);
    const ms = Math.max(2200, Math.round((words / (2.8 * rate)) * 1000));
    fallbackTimerRef.current = setTimeout(() => {
      if (!activeRef.current) return;
      const next = idx + 1;
      setChunkIndex(next);
      runGuidedFallback(next, rate);
    }, ms);
  };

  const speakChunk = (idx: number, rate: number) => {
    clearTimers();
    if (idx >= chunks.length) {
      activeRef.current = false;
      setStatus("idle");
      setChunkIndex(0);
      return;
    }

    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      runGuidedFallback(idx, rate);
      return;
    }

    try {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }

      const utterance = new SpeechSynthesisUtterance(chunks[idx]);
      utterance.rate = rate;
      utterance.lang = lang === "bn" ? "bn-BD" : "en-US";

      const voices = synth.getVoices();
      const targetPrefix = lang === "bn" ? "bn" : "en";
      const matchedVoice = voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      let completedTooFast = true;
      const fastGuardTimer = setTimeout(() => {
        completedTooFast = false;
      }, 350);

      utterance.onend = () => {
        clearTimeout(fastGuardTimer);
        if (!activeRef.current) return;
        // If TTS completed nearly instantaneously without real audio output, switch to guided reading pace
        if (completedTooFast) {
          runGuidedFallback(idx, rate);
          return;
        }
        const next = idx + 1;
        setChunkIndex(next);
        speakChunk(next, rate);
      };

      utterance.onerror = (ev) => {
        clearTimeout(fastGuardTimer);
        if (!activeRef.current) return;
        if (ev.error === "canceled" || ev.error === "interrupted") return;
        runGuidedFallback(idx, rate);
      };

      setGuidedFallback(false);
      synth.speak(utterance);

      // If browser environment has no active speech engine, fall back cleanly to guided reading pace
      if (voices.length === 0) {
        fallbackTimerRef.current = setTimeout(() => {
          if (activeRef.current && !synth.speaking && !synth.pending) {
            runGuidedFallback(idx, rate);
          }
        }, 450);
      }
    } catch {
      runGuidedFallback(idx, rate);
    }
  };

  const handlePlayPause = () => {
    if (status === "playing") {
      activeRef.current = false;
      clearTimers();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.pause();
      }
      setStatus("paused");
      return;
    }

    if (status === "paused") {
      activeRef.current = true;
      setStatus("playing");
      if (
        !guidedFallback &&
        typeof window !== "undefined" &&
        "speechSynthesis" in window &&
        window.speechSynthesis.paused
      ) {
        window.speechSynthesis.resume();
      } else {
        speakChunk(chunkIndex, speed);
      }
      return;
    }

    activeRef.current = true;
    setStatus("playing");
    speakChunk(chunkIndex, speed);
  };

  const handleStop = () => {
    activeRef.current = false;
    clearTimers();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setStatus("idle");
    setChunkIndex(0);
    setGuidedFallback(false);
  };

  const handleSpeedChange = (nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (status === "playing") {
      speakChunk(chunkIndex, nextSpeed);
    }
  };

  const progressPct =
    chunks.length > 0 ? Math.min(100, Math.round(((chunkIndex + 1) / chunks.length) * 100)) : 0;

  return (
    <div
      id="audio-player"
      className="my-7 rounded-sm border border-gold-sovereign/40 bg-navy-deep px-5 py-4 text-cream shadow-md"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={handlePlayPause}
            aria-label={status === "playing" ? "Pause audio narration" : "Listen to essay audio"}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gold-bright text-navy-deep shadow-sm transition hover:bg-[#e1be72]"
          >
            {status === "playing" ? (
              <Pause className="h-5 w-5 fill-current" />
            ) : (
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            )}
          </button>

          <div>
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-bright">
              <Headphones className="h-3.5 w-3.5" />
              <span>
                {lang === "bn" ? "অডিও প্রবন্ধ (TTS শ্রবণ)" : "LISTEN TO THIS ESSAY · AUDIO EDITION"}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-cream/80">
              {status === "playing"
                ? lang === "bn"
                  ? `চলছে (${chunkIndex + 1}/${chunks.length} অনুচ্ছেদ)${guidedFallback ? " · গাইডেড মোড" : ""}...`
                  : `${guidedFallback ? "Guided reading pace" : "Narrating"} · Paragraph ${chunkIndex + 1} of ${chunks.length}...`
                : status === "paused"
                ? lang === "bn"
                  ? `বিরতি (${chunkIndex + 1}/${chunks.length} অনুচ্ছেদ)`
                  : `Paused at paragraph ${chunkIndex + 1} of ${chunks.length}`
                : lang === "bn"
                ? `ব্যস্ত পাঠকদের জন্য সম্পূর্ণ প্রবন্ধ শুনুন · আনুমানিক সময় ${durationLabel}`
                : `Voice narration for unhurried listening · Est. ${durationLabel}`}
            </p>
          </div>
        </div>

        {/* Speed & Stop Controls */}
        <div className="flex items-center gap-2">
          <Volume2 className="hidden h-4 w-4 text-gold-bright/80 sm:block" />
          <div className="flex items-center rounded-sm border border-cream/20 bg-navy-royal/70 p-0.5 text-[11px]">
            {SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => handleSpeedChange(s)}
                className={`cursor-pointer rounded-[2px] px-2 py-1 font-mono transition ${
                  speed === s
                    ? "bg-gold-bright font-semibold text-navy-deep"
                    : "text-cream/75 hover:text-cream"
                }`}
              >
                {s}x
              </button>
            ))}
          </div>

          {status !== "idle" && (
            <button
              type="button"
              onClick={handleStop}
              aria-label="Stop narration"
              className="cursor-pointer rounded-sm border border-cream/20 p-1.5 text-cream/75 transition hover:border-gold-bright hover:text-gold-bright"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
            </button>
          )}
        </div>
      </div>

      {/* Progress Track */}
      <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-cream/15">
        <div
          className="h-full bg-gold-bright transition-all duration-300"
          style={{ width: `${status === "idle" ? 0 : Math.max(8, progressPct)}%` }}
        />
      </div>
    </div>
  );
}
