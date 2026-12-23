/**
 * Christmas Music Box Engine (Web Audio API)
 * Warm celesta / wooden music-box tones with gentle reverb and harp accompaniment.
 * Plays classic Christmas melodies reliably offline & online, or uses a custom MP3 if configured.
 */
class ChristmasMusicBox {
  constructor(customAudioUrl = "") {
    this.customAudioUrl = customAudioUrl;
    this.audioEl = null;
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.isPlaying = false;
    this.timerId = null;
    this.trackIndex = 0;
    this.noteIndex = 0;
    this.onTrackChange = null;

    this.noteFreqs = {
      C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
      C4: 261.63, Cs4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99,
      G4: 392.0, Ab4: 415.3, A4: 440.0, Bb4: 466.16, B4: 493.88,
      C5: 523.25, Cs5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99,
      G5: 783.99, A5: 880.0, B5: 987.77, C6: 1046.5
    };

    // [melodyNote, beats, optionalBassChordNote]
    this.tracks = [
      {
        title: "Happy Birthday to You 🎂",
        tempo: 112,
        notes: [
          ["G4", 0.75, "C3"], ["G4", 0.25], ["A4", 1, "C3"], ["G4", 1], ["C5", 1, "G3"], ["B4", 2, "G3"],
          ["G4", 0.75, "G3"], ["G4", 0.25], ["A4", 1, "G3"], ["G4", 1], ["D5", 1, "C3"], ["C5", 2, "C3"],
          ["G4", 0.75, "C3"], ["G4", 0.25], ["G5", 1, "C3"], ["E5", 1], ["C5", 1, "F3"], ["B4", 1, "F3"], ["A4", 2, "F3"],
          ["F5", 0.75, "F3"], ["F5", 0.25], ["E5", 1, "C3"], ["C5", 1], ["D5", 1, "G3"], ["C5", 3, "C3"], ["rest", 1]
        ]
      },
      {
        title: "We Wish You a Merry Christmas 🎄",
        tempo: 132,
        notes: [
          ["D4", 1, "G3"],
          ["G4", 1, "G3"], ["G4", 0.5], ["A4", 0.5], ["G4", 0.5], ["Fs4", 0.5],
          ["E4", 1, "C3"], ["E4", 1], ["E4", 1],
          ["A4", 1, "A3"], ["A4", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 0.5],
          ["Fs4", 1, "D3"], ["D4", 1], ["D4", 1],
          ["B4", 1, "B3"], ["B4", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5],
          ["G4", 1, "E3"], ["E4", 1], ["D4", 0.5], ["D4", 0.5],
          ["E4", 1, "C3"], ["A4", 1, "D3"], ["Fs4", 1],
          ["G4", 2.5, "G3"], ["rest", 0.5],
          // Second phrase
          ["D4", 1, "G3"],
          ["G4", 1, "G3"], ["G4", 1], ["G4", 1],
          ["Fs4", 2, "D3"], ["Fs4", 1],
          ["G4", 1, "E3"], ["Fs4", 1], ["E4", 1],
          ["D4", 2, "D3"], ["A4", 1],
          ["B4", 1, "G3"], ["A4", 0.5], ["A4", 0.5], ["G4", 0.5], ["G4", 0.5],
          ["D5", 1, "D3"], ["D4", 1], ["D4", 0.5], ["D4", 0.5],
          ["E4", 1, "C3"], ["A4", 1, "D3"], ["Fs4", 1],
          ["G4", 3, "G3"], ["rest", 1]
        ]
      },
      {
        title: "Silent Night (Đêm Thánh Vô Cùng)",
        tempo: 92,
        notes: [
          ["G4", 1.5, "C3"], ["A4", 0.5], ["G4", 1],
          ["E4", 3, "C3"],
          ["G4", 1.5, "C3"], ["A4", 0.5], ["G4", 1],
          ["E4", 3, "C3"],
          ["D5", 2, "G3"], ["D5", 1],
          ["B4", 3, "G3"],
          ["C5", 2, "C3"], ["C5", 1],
          ["G4", 3, "C3"],
          ["A4", 2, "F3"], ["A4", 1],
          ["C5", 1.5, "F3"], ["B4", 0.5], ["A4", 1],
          ["G4", 1.5, "C3"], ["A4", 0.5], ["G4", 1],
          ["E4", 3, "C3"],
          ["A4", 2, "F3"], ["A4", 1],
          ["C5", 1.5, "F3"], ["B4", 0.5], ["A4", 1],
          ["G4", 1.5, "C3"], ["A4", 0.5], ["G4", 1],
          ["E4", 3, "C3"],
          ["D5", 2, "G3"], ["D5", 1],
          ["F5", 1.5, "G3"], ["D5", 0.5], ["B4", 1],
          ["C5", 3, "C3"],
          ["E5", 3, "C3"],
          ["C5", 1, "C3"], ["G4", 1], ["E4", 1],
          ["G4", 1.5, "G3"], ["F4", 0.5], ["D4", 1],
          ["C4", 3.5, "C3"], ["rest", 1.5]
        ]
      },
      {
        title: "Jingle Bells (Hộp Nhạc)",
        tempo: 138,
        notes: [
          ["E5", 1, "C3"], ["E5", 1], ["E5", 2, "G3"],
          ["E5", 1, "C3"], ["E5", 1], ["E5", 2, "G3"],
          ["E5", 1, "C3"], ["G5", 1], ["C5", 1.5, "E3"], ["D5", 0.5],
          ["E5", 3.5, "C3"], ["rest", 0.5],
          ["F5", 1, "F3"], ["F5", 1], ["F5", 1.5, "A3"], ["F5", 0.5],
          ["F5", 1, "C3"], ["E5", 1], ["E5", 1], ["E5", 0.5], ["E5", 0.5],
          ["E5", 1, "D3"], ["D5", 1], ["D5", 1], ["E5", 1],
          ["D5", 2, "G3"], ["G5", 2, "G3"],
          ["E5", 1, "C3"], ["E5", 1], ["E5", 2, "G3"],
          ["E5", 1, "C3"], ["E5", 1], ["E5", 2, "G3"],
          ["E5", 1, "C3"], ["G5", 1], ["C5", 1.5, "E3"], ["D5", 0.5],
          ["E5", 3.5, "C3"], ["rest", 0.5],
          ["F5", 1, "F3"], ["F5", 1], ["F5", 1.5, "A3"], ["F5", 0.5],
          ["F5", 1, "C3"], ["E5", 1], ["E5", 1], ["E5", 0.5], ["E5", 0.5],
          ["G5", 1, "G3"], ["G5", 1], ["F5", 1], ["D5", 1],
          ["C5", 3.5, "C3"], ["rest", 1.5]
        ]
      }
    ];
  }

  getCurrentTrackTitle() {
    if (this.customAudioUrl) return "Nhạc Giáng Sinh ♥";
    return this.tracks[this.trackIndex].title;
  }

  initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.24;

    // Gentle warm impulse response for dreamy starry reverb
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * 1.8);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.8);
      }
    }
    this.reverbNode = this.ctx.createConvolver();
    this.reverbNode.buffer = impulse;

    const wetGain = this.ctx.createGain();
    wetGain.gain.value = 0.28;

    const dryGain = this.ctx.createGain();
    dryGain.gain.value = 0.85;

    this.masterGain.connect(dryGain);
    this.masterGain.connect(this.reverbNode);
    this.reverbNode.connect(wetGain);
    dryGain.connect(this.ctx.destination);
    wetGain.connect(this.ctx.destination);
  }

  playMusicBoxNote(freq, durationSec, volume = 0.35, isBass = false) {
    if (!this.ctx || !freq) return;
    const now = this.ctx.currentTime;

    // Primary warm sine tone
    const osc1 = this.ctx.createOscillator();
    osc1.type = isBass ? "triangle" : "sine";
    osc1.frequency.setValueAtTime(freq, now);

    // Delicate music-box bell overtone (2x & 3x harmonic shimmer)
    const osc2 = this.ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * (isBass ? 2 : 3), now);

    const gain1 = this.ctx.createGain();
    const gain2 = this.ctx.createGain();

    const release = Math.max(durationSec * 1.4, isBass ? 1.4 : 1.0);

    gain1.gain.setValueAtTime(0.0001, now);
    gain1.gain.linearRampToValueAtTime(volume, now + (isBass ? 0.03 : 0.012));
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + release);

    gain2.gain.setValueAtTime(0.0001, now);
    gain2.gain.linearRampToValueAtTime(volume * (isBass ? 0.14 : 0.22), now + 0.008);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(release * 0.55, 0.7));

    osc1.connect(gain1);
    osc2.connect(gain2);
    gain1.connect(this.masterGain);
    gain2.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + release + 0.05);
    osc2.stop(now + release + 0.05);
  }

  playSparkleChime() {
    try {
      this.initContext();
      if (this.ctx.state === "suspended") this.ctx.resume();
      const notes = ["C5", "E5", "G5", "B5", "C6"];
      notes.forEach((n, idx) => {
        setTimeout(() => {
          this.playMusicBoxNote(this.noteFreqs[n], 0.9, 0.22, false);
        }, idx * 75);
      });
    } catch {
      // Audio unavailable
    }
  }

  scheduleNext() {
    if (!this.isPlaying) return;
    const track = this.tracks[this.trackIndex];
    const [noteName, beats, bassName] = track.notes[this.noteIndex];
    const beatSec = 60 / track.tempo;
    const durSec = beats * beatSec;

    if (noteName !== "rest" && this.noteFreqs[noteName]) {
      this.playMusicBoxNote(this.noteFreqs[noteName], durSec, 0.34, false);
    }
    if (bassName && this.noteFreqs[bassName]) {
      this.playMusicBoxNote(this.noteFreqs[bassName], durSec * 1.4, 0.15, true);
    }

    this.noteIndex++;
    if (this.noteIndex >= track.notes.length) {
      this.noteIndex = 0;
      this.trackIndex = (this.trackIndex + 1) % this.tracks.length;
      if (typeof this.onTrackChange === "function") {
        this.onTrackChange(this.getCurrentTrackTitle());
      }
    }

    this.timerId = setTimeout(() => this.scheduleNext(), durSec * 1000);
  }

  start() {
    if (this.isPlaying) return;
    if (this.customAudioUrl) {
      if (!this.audioEl) {
        this.audioEl = new Audio(this.customAudioUrl);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.65;
      }
      this.audioEl.play().catch(() => {});
      this.isPlaying = true;
      return;
    }

    try {
      this.initContext();
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      this.isPlaying = true;
      if (typeof this.onTrackChange === "function") {
        this.onTrackChange(this.getCurrentTrackTitle());
      }
      this.scheduleNext();
    } catch {
      this.isPlaying = false;
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  nextTrack() {
    if (this.customAudioUrl) return this.getCurrentTrackTitle();
    const wasPlaying = this.isPlaying;
    this.stop();
    this.trackIndex = (this.trackIndex + 1) % this.tracks.length;
    this.noteIndex = 0;
    if (wasPlaying) this.start();
    if (typeof this.onTrackChange === "function") {
      this.onTrackChange(this.getCurrentTrackTitle());
    }
    return this.getCurrentTrackTitle();
  }
}

window.ChristmasMusicBox = ChristmasMusicBox;
