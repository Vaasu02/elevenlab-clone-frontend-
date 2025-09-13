"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useAudio } from "../contexts/AudioContext";


const initialText = `In the ancient land of Eldoria, where skies shimmered and forests whispered secrets to the wind, lived a dragon named Zephyros. Not the "burn it all down" kind, but he was gentle, wise, with eyes like old stars. Even the birds fell silent when he passed.`;

export default function TextToSpeechPanel() {
  const [language, setLanguage] = useState<"EN" | "AR">("EN");
  const [isPlaying, setIsPlaying] = useState(false);
  const [value, setValue] = useState(initialText);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // Use the audio context
  const { 
    currentAudioUrl, 
    isLoading, 
    error, 
    fetchAudioByLanguage, 
    clearError 
  } = useAudio();
  const filename = useMemo(() => (language === "EN" ? "english" : "arabic") + "-sample.wav", [language]);

  // Fetch audio from API when language changes
  useEffect(() => {
    const languageCode = language === "EN" ? "en" : "ar";
    fetchAudioByLanguage(languageCode);
    setIsPlaying(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]); // Only depend on language to prevent infinite loops

  // Update audio source when URL changes
  useEffect(() => {
    if (currentAudioUrl && audioRef.current) {
      audioRef.current.src = currentAudioUrl;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [currentAudioUrl]);

  const onPlay = async () => {
    if (!audioRef.current) return;
    try {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch {
      // ignore
    }
  };

  const onDownload = () => {
    if (!currentAudioUrl) return;
    const a = document.createElement("a");
    a.href = currentAudioUrl;
    a.download = filename;
    a.click();
  };

  return (
    <section className="w-full">
      {/* Tabs */}
      <div className="flex gap-2 flex-wrap justify-center text-sm font-medium text-gray-600">
        {[
          { key: "tts", label: "Text to Speech", active: true },
          { key: "agents", label: "Agents" },
          { key: "music", label: "Music" },
          { key: "stt", label: "Speech to Text" },
          { key: "dubbing", label: "Dubbing" },
          { key: "cloning", label: "Voice Cloning" },
          { key: "reader", label: "ElevenReader" },
        ].map((t) => (
          <div
            key={t.key}
            className={`px-3 py-1.5 rounded-full border text-xs sm:text-sm ${
              t.active
                ? "border-black/20 bg-white shadow-sm text-gray-900"
                : "border-black/10 bg-gray-50 text-gray-500"
            }`}
          >
            {t.label}
          </div>
        ))}
      </div>

      {/* Card */}
      <div className="relative mt-4 rounded-2xl border border-black/10 bg-white shadow-[0_6px_30px_rgba(0,0,0,0.06)]">
        {/* Editor */}
        <div className="p-4 sm:p-6">
          <div className="rounded-xl border border-black/10 bg-white">
            <textarea
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full h-48 sm:h-56 resize-none rounded-xl p-4 sm:p-5 outline-none text-[15px] leading-7 text-gray-800 placeholder:text-gray-400"
              placeholder="Type your text here..."
            />
          </div>
        </div>

        {/* Bottom controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 sm:p-6 pt-0">
          <div className="flex items-center gap-2">
            <div className="relative">
              <select
                aria-label="Language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as "EN" | "AR")}
                className="appearance-none rounded-lg border border-black/10 bg-white px-3 py-2 pr-8 text-sm shadow-sm focus:outline-none"
              >
                <option value="EN">English</option>
                <option value="AR">Arabic</option>
              </select>
              <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-500">▾</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              className={`h-10 rounded-full px-5 transition-colors flex items-center gap-2 ${
                isLoading || !currentAudioUrl
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-black text-white hover:bg-black/90'
              }`}
              onClick={onPlay}
              disabled={isLoading || !currentAudioUrl}
            >
              {isLoading ? (
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : isPlaying ? (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              )}
              <span className="ml-1">
                {isLoading ? 'LOADING...' : 'PLAY'}
              </span>
            </button>
            <button
              className={`h-10 w-10 rounded-full border transition-colors flex items-center justify-center ${
                !currentAudioUrl
                  ? 'border-gray-200 cursor-not-allowed'
                  : 'border-gray-300 hover:bg-gray-50'
              }`}
              onClick={onDownload}
              disabled={!currentAudioUrl}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Error display */}
        {error && (
          <div className="mx-6 mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center justify-between">
              <p className="text-sm text-red-600">{error}</p>
              <button
                onClick={clearError}
                className="text-red-400 hover:text-red-600"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Footer gradient with label */}
        <div className="rounded-b-2xl overflow-hidden">
          <div className="relative h-10 bg-gradient-to-r from-red-400 to-purple-400">
            <p className="absolute inset-0 flex items-center justify-center text-[12px] font-medium text-gray-700">Powered by Eleven v3 (alpha)</p>
          </div>
        </div>

        <audio ref={audioRef} onEnded={() => setIsPlaying(false)} />
      </div>

      {/* CTA below card */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-center">
        <div className="text-[12px] font-semibold uppercase tracking-wider text-gray-700">
          Experience the full audio AI platform
        </div>
        <button className="h-9 rounded-full px-4 sm:px-5 bg-black text-white hover:bg-black/90 transition-colors">Sign up</button>
      </div>
    </section>
  );
}
