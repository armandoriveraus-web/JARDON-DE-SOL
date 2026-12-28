// Child-safe Web Audio API synthesizer + reliable bilingual voice engine.
// Automatically uses Gemini TTS when server quota is available & cached,
// and falls back synchronously to the best natural browser voice so speech
// NEVER gets dropped by browser autoplay/gesture policies or Chrome bugs.

import { LanguageMode } from './storage';
import { AnimalSoundId, synthesizeAnimalSound } from './animalSounds';

export type AnimalId = string;
export type RecordedAnimalId = AnimalSoundId;
export type VoiceLang = 'es-MX' | 'en-US';

interface SpeakOptions {
  lang?: VoiceLang;
  interrupt?: boolean;
}

const CACHE_NAME = 'jardin-sol-tts-v1';
const COOLDOWN_KEY = 'jardin_sol_tts_cooldown_until';

function scoreVoice(voice: SpeechSynthesisVoice, targetLang: VoiceLang): number {
  const vLang = voice.lang.toLowerCase();
  const name = voice.name.toLowerCase();
  const prefix = targetLang === 'en-US' ? 'en' : 'es';
  if (!vLang.startsWith(prefix)) return -1000;

  let score = 0;

  if (targetLang === 'es-MX') {
    if (vLang === 'es-mx') score += 35;
    else if (vLang === 'es-us') score += 30;
    else if (vLang === 'es-419') score += 28;
    else if (vLang === 'es-es') score += 22;
    else score += 10;
  } else {
    if (vLang === 'en-us') score += 35;
    else if (vLang === 'en-gb') score += 25;
    else score += 10;
  }

  // Strongly prefer natural/neural/online/enhanced voices over robotic local synths
  if (/natural|neural|online|wavenet|chirp|enhanced|premium|siri/.test(name)) score += 60;
  if (/google/.test(name)) score += 45;
  if (/dalia|paulina|monica|mónica|sofia|sofía|sabina|salome|salomé|paloma|elena|camila|lupe|aria|jenny|ava|samantha|allison/.test(name)) {
    score += 32;
  }
  if (/microsoft/.test(name)) score += 18;
  if (!voice.localService) score += 12;

  if (/espeak|eloquence|compact|mbrola|festival/.test(name)) score -= 80;
  if (/jorge|diego|carlos|juan|pablo|david|mark|george/.test(name)) score -= 4;

  return score;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private voices: SpeechSynthesisVoice[] = [];
  private spanishVoice: SpeechSynthesisVoice | null = null;
  private englishVoice: SpeechSynthesisVoice | null = null;
  private audioCache = new Map<string, string>();
  private currentAudio: HTMLAudioElement | null = null;
  private currentAbort: AbortController | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private sequenceToken = 0;
  private ttsCooldownUntil = 0;
  private serverTtsAvailable: boolean | null = null;
  private pendingCancelTimer: number | null = null;
  private animalClips = new Map<AnimalId, HTMLAudioElement>();
  private currentAnimalAudio: HTMLAudioElement | null = null;
  private animalPlayToken = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const stored = window.sessionStorage.getItem(COOLDOWN_KEY);
        if (stored) {
          const parsed = Number(stored);
          if (Number.isFinite(parsed) && parsed > Date.now()) {
            this.ttsCooldownUntil = parsed;
            this.serverTtsAvailable = false;
          }
        }
      } catch {
        // Ignore sessionStorage restrictions
      }

      if ('speechSynthesis' in window) {
        const refreshVoices = () => {
          const list = window.speechSynthesis.getVoices();
          if (!list.length) return;
          this.voices = list;
          this.spanishVoice = this.pickBestVoice('es-MX');
          this.englishVoice = this.pickBestVoice('en-US');
        };
        refreshVoices();
        window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
      }

      // Preload real animal recordings across all 3 levels for instant playback
      const ALL_ANIMAL_IDS: AnimalId[] = [
        'lion',
        'cow',
        'elephant',
        'frog',
        'duck',
        'rooster',
        'horse',
        'sheep',
        'owl',
        'wolf',
        'dolphin',
        'donkey',
        'crow',
        'whale',
        'eagle',
      ];
      ALL_ANIMAL_IDS.forEach((id) => {
        const el = new Audio(`/audio/${id}.mp3`);
        el.preload = 'auto';
        el.volume = 0.96;
        this.animalClips.set(id, el);
      });

      // Check server TTS status once silently in background (never blocks a tap!)
      void this.probeServerTts();

      // Unlock Web Audio & speechSynthesis cleanly on first user interaction
      const unlock = () => {
        this.getContext();
        if ('speechSynthesis' in window) {
          try {
            if (window.speechSynthesis.paused) {
              window.speechSynthesis.resume();
            }
            const list = window.speechSynthesis.getVoices();
            if (list.length > 0 && this.voices.length === 0) {
              this.voices = list;
              this.spanishVoice = this.pickBestVoice('es-MX');
              this.englishVoice = this.pickBestVoice('en-US');
            }
            // Silent gesture warm-up so Safari/Chrome allow delayed speech after animal roars
            if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
              const warmup = new SpeechSynthesisUtterance(' ');
              warmup.volume = 0;
              window.speechSynthesis.speak(warmup);
            }
          } catch {
            // Ignore unlock errors
          }
        }
      };
      window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    }
  }

  private async probeServerTts(): Promise<void> {
    if (Date.now() < this.ttsCooldownUntil) {
      this.serverTtsAvailable = false;
      return;
    }
    try {
      const res = await fetch('/api/tts/status');
      if (!res.ok) {
        this.serverTtsAvailable = false;
        return;
      }
      const data = (await res.json()) as {
        available?: boolean;
        retryAfterSec?: number;
        daily?: boolean;
      };
      if (data.available === false) {
        const wait = typeof data.retryAfterSec === 'number' && data.retryAfterSec > 0 ? data.retryAfterSec : 60;
        this.setCooldown(data.daily ? Math.max(wait, 3600) : wait);
        this.serverTtsAvailable = false;
      } else {
        this.serverTtsAvailable = true;
      }
    } catch {
      this.serverTtsAvailable = false;
    }
  }

  private pickBestVoice(lang: VoiceLang): SpeechSynthesisVoice | null {
    const candidates = this.voices
      .map((voice) => ({ voice, score: scoreVoice(voice, lang) }))
      .filter((entry) => entry.score > -500)
      .sort((a, b) => b.score - a.score);
    return candidates[0]?.voice ?? null;
  }

  private setCooldown(seconds: number) {
    const until = Date.now() + Math.max(15, seconds) * 1000;
    this.ttsCooldownUntil = until;
    this.serverTtsAvailable = false;
    try {
      window.sessionStorage.setItem(COOLDOWN_KEY, String(until));
    } catch {
      // Ignore storage restrictions
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      this.stopSpeech();
    }
  }

  public isMuted() {
    return this.muted;
  }

  public stopAnimalSound() {
    this.animalPlayToken += 1;
    if (this.currentAnimalAudio) {
      this.currentAnimalAudio.onended = null;
      this.currentAnimalAudio.onerror = null;
      this.currentAnimalAudio.pause();
      this.currentAnimalAudio.currentTime = 0;
      this.currentAnimalAudio = null;
    }
  }

  public stopSpeech() {
    this.sequenceToken += 1;
    this.stopAnimalSound();
    if (this.pendingCancelTimer !== null) {
      window.clearTimeout(this.pendingCancelTimer);
      this.pendingCancelTimer = null;
    }
    if (this.currentAbort) {
      this.currentAbort.abort();
      this.currentAbort = null;
    }
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    this.activeUtterance = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch {
        // Ignore cancel errors
      }
    }
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private cleanForSpeech(text: string): string {
    return text
      .replace(/¡+/g, '')
      .replace(/grrrr+/gi, 'grrr')
      .replace(/muuu+/gi, 'muu')
      .replace(/prrrr+/gi, 'prrr')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private browserSpeakSync(text: string, lang: VoiceLang, token: number): Promise<void> {
    return new Promise((resolve) => {
      if (this.muted || token !== this.sequenceToken || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        resolve();
        return;
      }

      const synth = window.speechSynthesis;

      const doSpeak = () => {
        if (this.muted || token !== this.sequenceToken) {
          resolve();
          return;
        }
        try {
          if (synth.paused) synth.resume();

          if (this.voices.length === 0) {
            const refreshed = synth.getVoices();
            if (refreshed.length > 0) {
              this.voices = refreshed;
              this.spanishVoice = this.pickBestVoice('es-MX');
              this.englishVoice = this.pickBestVoice('en-US');
            }
          }

          const utterance = new SpeechSynthesisUtterance(this.cleanForSpeech(text));
          const voice =
            lang === 'en-US'
              ? this.englishVoice || this.pickBestVoice('en-US')
              : this.spanishVoice || this.pickBestVoice('es-MX');

          // Always assign lang; assign voice only if found so browser never errors on mismatch
          utterance.lang = voice?.lang || lang;
          if (voice) utterance.voice = voice;
          utterance.rate = lang === 'en-US' ? 0.92 : 0.96;
          utterance.pitch = 1.03;
          utterance.volume = 1;

          // Safety timeout so bilingual sequencing never stalls if onend is skipped by the browser
          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            window.clearTimeout(safetyTimer);
            if (this.activeUtterance === utterance) {
              this.activeUtterance = null;
            }
            resolve();
          };
          const safetyTimer = window.setTimeout(finish, Math.max(2500, text.length * 140));

          utterance.onend = finish;
          utterance.onerror = finish;

          // Retain strong reference so Chrome does not GC utterance mid-speech
          this.activeUtterance = utterance;
          synth.speak(utterance);

          // Kick resume if Chrome starts paused
          if (synth.paused) {
            synth.resume();
          }
        } catch {
          resolve();
        }
      };

      // Only cancel + brief delay if something is actively speaking/pending;
      // otherwise call speak() SYNCHRONOUSLY to preserve browser user activation!
      try {
        if (synth.speaking || synth.pending) {
          synth.cancel();
          this.pendingCancelTimer = window.setTimeout(() => {
            this.pendingCancelTimer = null;
            doSpeak();
          }, 45);
        } else {
          doSpeak();
        }
      } catch {
        doSpeak();
      }
    });
  }

  private async readFromPersistentCache(cacheKey: string): Promise<string | null> {
    const inMem = this.audioCache.get(cacheKey);
    if (inMem) return inMem;

    if (typeof window === 'undefined' || !('caches' in window)) return null;
    try {
      const cache = await window.caches.open(CACHE_NAME);
      const match = await cache.match(new Request(`/tts-cache/${encodeURIComponent(cacheKey)}`));
      if (!match) return null;
      const blob = await match.blob();
      if (!blob.size) return null;
      const url = URL.createObjectURL(blob);
      this.audioCache.set(cacheKey, url);
      return url;
    } catch {
      return null;
    }
  }

  private async writeToPersistentCache(cacheKey: string, blob: Blob): Promise<string> {
    const url = URL.createObjectURL(blob);
    this.audioCache.set(cacheKey, url);
    if (typeof window !== 'undefined' && 'caches' in window) {
      try {
        const cache = await window.caches.open(CACHE_NAME);
        await cache.put(
          new Request(`/tts-cache/${encodeURIComponent(cacheKey)}`),
          new Response(blob, { headers: { 'Content-Type': 'audio/wav' } })
        );
      } catch {
        // Ignore storage quota errors
      }
    }
    return url;
  }

  private canUseServerTts(): boolean {
    if (Date.now() < this.ttsCooldownUntil) return false;
    return this.serverTtsAvailable === true;
  }

  private async fetchServerAudioUrl(
    text: string,
    lang: VoiceLang,
    signal: AbortSignal
  ): Promise<string | null> {
    const cacheKey = `${lang}::${text.toLowerCase().trim()}`;
    const cachedUrl = await this.readFromPersistentCache(cacheKey);
    if (cachedUrl) return cachedUrl;

    if (!this.canUseServerTts()) return null;

    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, lang }),
      signal,
    });

    if (response.status === 429) {
      let retrySec = 60;
      try {
        const info = (await response.json()) as { retryAfterSec?: number; daily?: boolean };
        if (typeof info.retryAfterSec === 'number' && info.retryAfterSec > 0) {
          retrySec = info.retryAfterSec;
        }
        if (info.daily) retrySec = Math.max(retrySec, 3600);
      } catch {
        const header = response.headers.get('Retry-After');
        if (header && Number(header) > 0) retrySec = Number(header);
      }
      this.setCooldown(retrySec);
      return null;
    }

    if (!response.ok) return null;

    const blob = await response.blob();
    if (!blob.size) return null;

    return this.writeToPersistentCache(cacheKey, blob);
  }

  private playUrl(url: string, token: number): Promise<boolean> {
    return new Promise((resolve) => {
      if (this.muted || token !== this.sequenceToken) {
        resolve(false);
        return;
      }
      const audio = new Audio(url);
      audio.volume = 0.98;
      this.currentAudio = audio;
      audio.onended = () => {
        if (this.currentAudio === audio) this.currentAudio = null;
        resolve(true);
      };
      audio.onerror = () => {
        if (this.currentAudio === audio) this.currentAudio = null;
        resolve(false);
      };
      audio.play().catch(() => {
        if (this.currentAudio === audio) this.currentAudio = null;
        resolve(false);
      });
    });
  }

  private speakOnce(text: string, lang: VoiceLang, token: number): Promise<void> {
    const clean = text.trim();
    if (!clean || this.muted || token !== this.sequenceToken) {
      return Promise.resolve();
    }

    const cacheKey = `${lang}::${clean.toLowerCase()}`;
    const memCachedUrl = this.audioCache.get(cacheKey);
    if (memCachedUrl) {
      return this.playUrl(memCachedUrl, token).then((played) => {
        if (!played && token === this.sequenceToken && !this.muted) {
          return this.browserSpeakSync(clean, lang, token);
        }
      });
    }

    // Fast synchronous path when server TTS is unavailable or on cooldown:
    // preserves browser user activation so voice ALWAYS plays!
    if (!this.canUseServerTts()) {
      return this.browserSpeakSync(clean, lang, token);
    }

    // Otherwise try cached/Gemini TTS with graceful fallback to browser speech
    return (async () => {
      const controller = new AbortController();
      this.currentAbort = controller;
      try {
        const url = await this.fetchServerAudioUrl(clean, lang, controller.signal);
        if (token !== this.sequenceToken || this.muted) return;
        if (url) {
          const played = await this.playUrl(url, token);
          if (played) return;
        }
        await this.browserSpeakSync(clean, lang, token);
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (token === this.sequenceToken && !this.muted) {
          await this.browserSpeakSync(clean, lang, token);
        }
      } finally {
        if (this.currentAbort === controller) this.currentAbort = null;
      }
    })();
  }

  public speak(text: string, optionsOrInterrupt: boolean | SpeakOptions = true): void {
    if (this.muted) return;
    const opts: SpeakOptions =
      typeof optionsOrInterrupt === 'boolean'
        ? { interrupt: optionsOrInterrupt, lang: 'es-MX' }
        : { interrupt: optionsOrInterrupt.interrupt ?? true, lang: optionsOrInterrupt.lang ?? 'es-MX' };

    if (opts.interrupt) {
      this.stopSpeech();
    }
    const token = this.sequenceToken;
    void this.speakOnce(text, opts.lang ?? 'es-MX', token);
  }

  public speakBilingual(esText: string, enText: string, mode: LanguageMode): void {
    if (this.muted) return;
    this.stopSpeech();
    const token = this.sequenceToken;

    if (mode === 'es') {
      void this.speakOnce(esText, 'es-MX', token);
    } else if (mode === 'en') {
      void this.speakOnce(enText, 'en-US', token);
    } else {
      void (async () => {
        await this.speakOnce(esText, 'es-MX', token);
        if (token !== this.sequenceToken || this.muted) return;
        await new Promise((r) => window.setTimeout(r, 200));
        if (token !== this.sequenceToken || this.muted) return;
        await this.speakOnce(enText, 'en-US', token);
      })();
    }
  }

  public playTap() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  public playBubblePop() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.075);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);

    const spark = ctx.createOscillator();
    const sGain = ctx.createGain();
    spark.type = 'triangle';
    spark.frequency.setValueAtTime(1046.5, now + 0.03);
    sGain.gain.setValueAtTime(0.001, now + 0.03);
    sGain.gain.linearRampToValueAtTime(0.08, now + 0.045);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    spark.connect(sGain);
    sGain.connect(ctx.destination);
    spark.start(now + 0.03);
    spark.stop(now + 0.24);
  }

  public playWoodClack() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(310, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.06);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  public playSoftNudge() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.14);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  public playXylophone(freq: number) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const fundamental = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const overGain = ctx.createGain();

    fundamental.type = 'sine';
    fundamental.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 3, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3200, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

    overGain.gain.setValueAtTime(0.001, now);
    overGain.gain.linearRampToValueAtTime(0.06, now + 0.005);
    overGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    fundamental.connect(filter);
    overtone.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    fundamental.start(now);
    overtone.start(now);
    fundamental.stop(now + 0.95);
    overtone.stop(now + 0.2);
  }

  public playCelebration() {
    const ctx = this.getContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const now = ctx.currentTime + idx * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.45);
    });
  }

  public playAnimalSound(id: AnimalId, onEnded?: () => void) {
    if (this.muted || typeof window === 'undefined') {
      onEnded?.();
      return;
    }
    this.stopAnimalSound();

    // Only play MP3 clips for the 15 animals that have real recorded audio;
    // for Levels 4–20 play a soft friendly chime and immediately proceed to voice.
    const baseClip = this.animalClips.get(id);
    if (!baseClip) {
      this.playTap();
      onEnded?.();
      return;
    }

    const token = this.animalPlayToken;
    const audio = baseClip;

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      if (this.currentAnimalAudio === audio) {
        this.currentAnimalAudio = null;
      }
      if (token === this.animalPlayToken && !this.muted) {
        onEnded?.();
      }
    };

    const fallbackToSynth = () => {
      if (done || token !== this.animalPlayToken || this.muted) return;
      const ctx = this.getContext();
      if (ctx) synthesizeAnimalSound(ctx, id as AnimalSoundId);
      window.setTimeout(finish, 950);
    };

    audio.currentTime = 0;
    audio.volume = 0.96;
    audio.onended = finish;
    audio.onerror = fallbackToSynth;
    this.currentAnimalAudio = audio;

    audio.play().catch(fallbackToSynth);
  }
}

export const sound = new SoundEngine();
