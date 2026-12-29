import { useEffect, useRef, useState } from "react";
import { Play, Square } from "lucide-react";

/* ---------------- VOICES ---------------- */
/* Hinglish = Hindi written in Roman letters. Browsers read it best with an
   Indian-English voice (en-IN), so that is the language code used for it. */
interface Voice {
  id: string;
  label: string;
  code: string;
  sample: string;
}

interface Word {
  word: string;
  start: number;
}

interface VoiceTabsProps {
  voices: Voice[];
  voice: Voice;
  onPick: (voice: Voice) => void;
}

interface TextInputProps {
  text: string;
  setText: (value: string) => void;
}

interface LiveSubtitlesProps {
  words: Word[];
  activeWord: number;
}

interface AudioControlsProps {
  playing: boolean;
  text: string;
  onToggle: () => void;
}

const VOICES: Voice[] = [
  {
    id: "english",
    label: "English",
    code: "en-IN",
    sample: "Welcome to Digimind Technology. We build smart digital products.",
  },
  {
    id: "hindi",
    label: "हिंदी",
    code: "hi-IN",
    sample: "नमस्ते! Digimind Technology में आपका स्वागत है।",
  },
  // {
  //   id: "hinglish",
  //   label: "Hinglish",
  //   code: "en-IN",
  //   sample: "Namaste! Digimind Technology mein aapka swagat hai.",
  // },
];

/* ---------------- HELPERS ---------------- */

function splitWords(text: string): Word[] {
  return Array.from(text.matchAll(/\S+/g)).map((m) => ({
    word: m[0],
    start: m.index ?? 0,
  }));
}

function findVoice(code: string): SpeechSynthesisVoice | null {
  const list = window.speechSynthesis.getVoices();
  const lang = code.toLowerCase();
  return (
    list.find((v) => v.lang.toLowerCase().replace("_", "-") === lang) ||
    list.find((v) => v.lang.toLowerCase().startsWith(lang.split("-")[0])) ||
    null
  );
}

/* ---------------- VOICE TABS ---------------- */

function VoiceTabs({ voices, voice, onPick }: VoiceTabsProps) {
  return (
    <div
      className="relative flex flex-wrap gap-2"
      role="tablist"
      aria-label="Voice"
    >
      {voices.map((v) => (
        <button
          key={v.id}
          role="tab"
          aria-selected={voice.id === v.id}
          onClick={() => onPick(v)}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
            voice.id === v.id
              ? "border-[#2143a2]/50 bg-[#2143a2] text-white shadow-[0_0_20px_rgba(6,165,231,0.12)]"
              : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/30 hover:bg-white/10 hover:text-white"
          }`}
        >
          {v.label}
        </button>
      ))}
    </div>
  );
}

/* ---------------- TEXT INPUT ---------------- */

function TextInput({ text, setText }: TextInputProps) {
  return (
    <>
      <label htmlFor="tts" className="sr-only">
        Text to speak
      </label>

      <textarea
        id="tts"
        rows={3}
        maxLength={300}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type English, हिंदी or Hinglish here..."
        className="relative mt-5 w-full resize-none rounded-[4px] border border-white/15 bg-black/25 p-4 text-sm leading-relaxed text-white placeholder:text-white/40 backdrop-blur-xxl transition-all duration-300 hover:border-white/25 focus:border-[#06a5e7]/60 focus:outline-none focus:ring-2 focus:ring-[#06a5e7]/20"
      />
    </>
  );
}

/* ---------------- LIVE SUBTITLES (word by word) ---------------- */

function LiveSubtitles({ words, activeWord }: LiveSubtitlesProps) {
  const shown = activeWord >= 0 ? words.slice(0, activeWord + 1) : [];

  return (
    <div
      className="relative mt-5 min-h-24 rounded-[4px] border border-white/15 bg-black/20 p-4 backdrop-blur-xl"
      aria-live="polite"
    >
      <p className="mb-2 text-xs font-medium tracking-wide text-white/50">
        Live Transcript
      </p>

      <p className="text-lg font-semibold leading-relaxed text-white">
        {shown.length === 0 ? (
          <span className="text-base font-normal text-white/40">
            Subtitles will appear here, one word at a time...
          </span>
        ) : (
          shown.map((item, i) => {
            const isActive = i === activeWord;
            return (
              <span
                key={`${i}-${item.word}`}
                className={`subtitle-word mr-[0.3em] inline-block transition-colors duration-300 ${
                  isActive ? "text-[#12e408]" : "text-white"
                }`}
              >
                {item.word}
              </span>
            );
          })
        )}
      </p>
    </div>
  );
}

/* ---------------- AUDIO CONTROLS ---------------- */

function AudioControls({ playing, text, onToggle }: AudioControlsProps) {
  return (
    <div className="relative mt-5 flex items-center gap-4">
      <button
        onClick={onToggle}
        disabled={!text.trim()}
        aria-label={playing ? "Stop" : "Play"}
        className="group relative flex h-12 w-12 flex-none items-center justify-center rounded-full bg-[#06a5e7] text-white shadow-lg shadow-[#06a5e7]/20 transition-all duration-300 hover:scale-110 hover:shadow-[#12e408]/30 disabled:opacity-50"
      >
        {playing && (
          <span className="absolute inset-0 animate-ping rounded-full bg-[#12e408]/30" />
        )}

        {playing ? (
          <Square className="relative h-5 w-5" fill="currentColor" />
        ) : (
          <Play className="relative h-5 w-5" fill="currentColor" />
        )}
      </button>

      {/* Audio waveform */}
      <div
        className="flex h-10 flex-1 items-center gap-[3px]"
        aria-hidden="true"
      >
        {Array.from({ length: 34 }).map((_, i) => (
          <span
            key={i}
            className={`w-[3px] flex-1 rounded-full ${
              playing ? "wave-bar bg-[#12e408]" : "bg-white/60"
            }`}
            style={{
              height: `${25 + Math.abs(Math.sin(i * 0.8)) * 75}%`,
              animationDelay: `${(i % 8) * 90}ms`,
            }}
          />
        ))}
      </div>

      <span className="whitespace-nowrap text-xs text-white/50">
        {text.length}/300
      </span>
    </div>
  );
}

/* ---------------- MAIN DEMO ---------------- */

function Demo() {
  const [voice, setVoice] = useState<Voice>(VOICES[0]);
  const [text, setText] = useState<string>(VOICES[0].sample);
  const [playing, setPlaying] = useState<boolean>(false);
  const [activeWord, setActiveWord] = useState<number>(-1);
  const [supported, setSupported] = useState<boolean>(true);
  const runId = useRef<number>(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const words = splitWords(text);

  useEffect(() => {
    if (!("speechSynthesis" in window)) {
      setSupported(false);
      return;
    }
    // Some browsers load voices late; touching the list triggers loading.
    window.speechSynthesis.getVoices();
    return () => {
      runId.current += 1;
      clearTimers();
      window.speechSynthesis.cancel();
    };
  }, []);

  function clearTimers() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }

  function stop() {
    runId.current += 1;
    clearTimers();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setPlaying(false);
    setActiveWord(-1);
  }

  function pick(v: Voice) {
    stop();
    setVoice(v);
    setText(v.sample);
  }

  function handleTextChange(value: string) {
    stop();
    setText(value);
  }

  function toggle() {
    if (!supported) return;
    if (playing) {
      stop();
      return;
    }

    const list = splitWords(text);
    if (list.length === 0) return;

    const id = ++runId.current;
    clearTimers();
    setActiveWord(-1);

    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice.code;
    const match = findVoice(voice.code);
    if (match) u.voice = match;
    u.rate = 0.95;

    let gotBoundary = false;

    u.onstart = () => {
      if (id !== runId.current) return;
      setPlaying(true);

      // Fallback: if the voice never reports word boundaries (common on
      // Android and network voices), reveal words on an estimated schedule.
      const t = setTimeout(() => {
        if (gotBoundary || id !== runId.current) return;
        const totalChars = list.reduce((n, w) => n + w.word.length + 1, 0);
        const totalMs = totalChars * 65; // about 65 ms per character
        let elapsed = 0;
        list.forEach((w, i) => {
          timers.current.push(
            setTimeout(() => {
              if (id === runId.current) setActiveWord(i);
            }, elapsed),
          );
          elapsed += (w.word.length + 1) * (totalMs / totalChars);
        });
      }, 450);
      timers.current.push(t);
    };

    u.onboundary = (event :SpeechSynthesisEvent) => {
      if (id !== runId.current) return;
      if (event.name && event.name !== "word") return;

      if (!gotBoundary) {
        gotBoundary = true;
        clearTimers(); // real events work, drop the estimated schedule
      }

      const idx = list.findIndex((item, i) => {
        const next = list[i + 1];
        const end = next ? next.start : text.length;
        return event.charIndex >= item.start && event.charIndex < end;
      });
      if (idx !== -1) setActiveWord(idx);
    };

    u.onend = () => {
      if (id !== runId.current) return;
      clearTimers();
      setPlaying(false);
      setActiveWord(list.length - 1);
    };

    u.onerror = () => {
      if (id !== runId.current) return;
      clearTimers();
      setPlaying(false);
    };

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    setPlaying(true);
  }

  return (
    <div className="relative isolate overflow-hidden rounded-[4px] border border-white/20 bg-[#2d56d7] p-6">
      <style>{`
        @keyframes wave {
          0%, 100% { transform: scaleY(0.35); }
          50% { transform: scaleY(1); }
        }
        .wave-bar { animation: wave 0.8s ease-in-out infinite; }

        @keyframes word-in {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .subtitle-word { animation: word-in 0.22s ease-out both; }

        @media (prefers-reduced-motion: reduce) {
          .wave-bar, .subtitle-word { animation: none; }
        }
      `}</style>

      <span className="absolute  right-4 top-[18px]  flex items-center justify-center ">
        <svg
          version="1.2"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 300 297"
          className="h-[120px] w-[120px]"
        >
          <g id="Digimind_fav-removebg-preview">
            <path
              id="Path 0"
              className="s0"
              d="m153.38 2.25c-1.69 1.24-15.3 14.63-30.25 29.75-14.95 15.13-27.19 27.73-27.2 28-0.01 0.27 0.56 1.05 1.28 1.71 0.98 0.93 17.89 1.29 70.29 1.5l69 0.29c0.03 9.3 0.14 40.91 0.27 76.25 0.22 60.44 0.33 64.25 1.98 64.24 0.96 0 14.9-13.17 30.98-29.25l29.22-29.24c0.05-133.27-0.14-142.69-1.45-144-1.3-1.3-10.59-1.5-71.27-1.5h-69.78z"
            ></path>
            <path
              id="Path 1"
              className="s1"
              d="m33.15 122.25c-22.48 22.35-29.27 29.66-28.78 31 0.59 1.64 4.85 1.75 70.13 1.75h69.5c0 107.73 0.23 139.68 0.5 140.5 0.28 0.82 1.06 1.51 1.75 1.51 0.69 0.01 14.4-13.15 30.47-29.25l29.22-29.26c0.06-142.51 0.03-143.51-1.94-144.5-1.28-0.64-27.24-1-71.72-1h-69.71z"
            ></path>
          </g>
        </svg>
      </span>
      {/* Glass gradient glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-56 w-56 rounded-full bg-[#06a5e7]/20 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 -z-10 h-56 w-56 rounded-full bg-[#12e408]/15 blur-[90px]" />

      <VoiceTabs voices={VOICES} voice={voice} onPick={pick} />

      <TextInput text={text} setText={handleTextChange} />

      {!supported && (
        <p className="mt-3 text-xs text-white/70">
          This browser does not support speech synthesis. Try Chrome, Edge or
          Safari.
        </p>
      )}

      <LiveSubtitles words={words} activeWord={activeWord} />

      <AudioControls playing={playing} text={text} onToggle={toggle} />
    </div>
  );
}

export default Demo;
