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
  const [supported, setSupported] = useState<boolean>(true);
  const activeRef = useRef<boolean>(false);

  const chunks = useMemo(() => [title, ...paragraphs].filter(Boolean), [title, paragraphs]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSupported(false);
    }
    return () => {
      activeRef.current = false;
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Reset playback when language switches
  useEffect(() => {
    activeRef.current = false;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setStatus("idle");
    setChunkIndex(0);
  }, [lang, title]);

  const speakChunk = (idx: number, rate: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (idx >= chunks.length) {
      activeRef.current = false;
      setStatus("idle");
      setChunkIndex(0);
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(chunks[idx]);
    utterance.rate = rate;
    utterance.lang = lang === "bn" ? "bn-BD" : "en-US";

    const voices = synth.getVoices();
    const targetPrefix = lang === "bn" ? "bn" : "en";
    const matchedVoice = voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onend = () => {
      if (!activeRef.current) return;
      const next = idx + 1;
      setChunkIndex(next);
      speakChunk(next, rate);
    };

    utterance.onerror = () => {
      activeRef.current = false;
      setStatus("idle");
    };

    synth.speak(utterance);
  };

  const handlePlayPause = () => {
    if (!supported) return;
    const synth = window.speechSynthesis;

    if (status === "playing") {
      synth.pause();
      setStatus("paused");
      return;
    }

    if (status === "paused") {
      synth.resume();
      setStatus("playing");
      return;
    }

    activeRef.current = true;
    setStatus("playing");
    speakChunk(chunkIndex, speed);
  };

  const handleStop = () => {
    activeRef.current = false;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setStatus("idle");
    setChunkIndex(0);
  };

  const handleSpeedChange = (nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (status === "playing") {
      speakChunk(chunkIndex, nextSpeed);
    }
  };

  const progressPct = chunks.length > 0 ? Math.min(100, Math.round((chunkIndex / chunks.length) * 100)) : 0;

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
            disabled={!supported}
            aria-label={status === "playing" ? "Pause audio narration" : "Listen to essay audio"}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-bright text-navy-deep shadow-sm transition hover:bg-[#e1be72] disabled:opacity-40"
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
              {!supported
                ? "Audio narration is not supported in this browser."
                : status === "playing"
                ? lang === "bn"
                  ? `শোনা হচ্ছে (${chunkIndex + 1}/${chunks.length} অনুচ্ছেদ)...`
                  : `Narrating paragraph ${chunkIndex + 1} of ${chunks.length}...`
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
                className={`rounded-[2px] px-2 py-1 font-mono transition ${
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
              className="rounded-sm border border-cream/20 p-1.5 text-cream/75 transition hover:border-gold-bright hover:text-gold-bright"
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
