import type { PhraseAudio } from '../types';

let currentAudio: HTMLAudioElement | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];
let playbackToken = 0;

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    refreshVoices();
  };
}

function pickBestEnglishVoice(): SpeechSynthesisVoice | undefined {
  const voices = refreshVoices();
  if (voices.length === 0) return undefined;

  // Prefer warm natural-sounding voices commonly available on iPad / Android / Desktop
  const preferredNames = [
    'Samantha',
    'Ava',
    'Allison',
    'Susan',
    'Serena',
    'Google US English',
    'Google UK English Female',
    'Microsoft Aria',
    'Microsoft Jenny',
  ];

  for (const name of preferredNames) {
    const match = voices.find((v) => v.name.includes(name) && v.lang.toLowerCase().startsWith('en'));
    if (match) return match;
  }

  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-us') ||
    voices.find((v) => v.lang.toLowerCase() === 'en-gb') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en'))
  );
}

export function stopSpeaking(): void {
  playbackToken += 1;

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

/** Gentle low wooden tap feedback synthesized locally (no external asset needed) */
let audioCtx: AudioContext | null = null;
export function playSoftWoodTap(): void {
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.055);
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  } catch {
    // Ignore audio context restrictions
  }
}

/**
 * Play a phrase:
 * 1. If phrase.audioUrl is provided, play the real audio clip first.
 * 2. Otherwise fall back smoothly to Web Speech API (slow, calm English voice).
 * Always cancels any previous phrase immediately so rapid toddler taps stay clean.
 */
export function speakPhrase(phrase: PhraseAudio, rate: number): Promise<void> {
  stopSpeaking();
  const token = playbackToken;

  return new Promise((resolve) => {
    const speakWithTts = () => {
      if (token !== playbackToken) {
        resolve();
        return;
      }
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        resolve();
        return;
      }
      try {
        const utterance = new SpeechSynthesisUtterance(phrase.text);
        const voice = pickBestEnglishVoice();
        if (voice) {
          utterance.voice = voice;
          utterance.lang = voice.lang;
        } else {
          utterance.lang = 'en-US';
        }
        utterance.rate = rate;
        utterance.pitch = 1.04;
        utterance.volume = 1;
        utterance.onend = () => resolve();
        utterance.onerror = () => resolve();
        window.speechSynthesis.speak(utterance);
      } catch {
        resolve();
      }
    };

    if (phrase.audioUrl) {
      const audio = new Audio(phrase.audioUrl);
      currentAudio = audio;
      audio.onended = () => {
        if (currentAudio === audio) currentAudio = null;
        resolve();
      };
      audio.onerror = () => {
        if (currentAudio === audio) currentAudio = null;
        speakWithTts();
      };
      audio.play().catch(() => {
        if (currentAudio === audio) currentAudio = null;
        speakWithTts();
      });
      return;
    }

    speakWithTts();
  });
}
