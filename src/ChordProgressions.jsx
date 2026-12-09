
import { useState, useRef } from "react";

const chords = {
  // Major triads
  C: [261.63, 329.63, 392.00],
  G: [392.00, 493.88, 587.33],
  F: [349.23, 440.0, 523.25],

  // Minor triads
  Am: [220.0, 261.63, 329.63],
  Dm: [293.66, 349.23, 440.0],
  Em: [329.63, 392.0, 493.88],

  // Major 7ths
  Cmaj7: [261.63, 329.63, 392.0, 493.88], // C E G B
  Fmaj7: [349.23, 440.0, 523.25, 659.25], // F A C E
  Gmaj7: [392.0, 493.88, 587.33, 739.99], // G B D F#

  // Minor 7ths
  Am7: [220.0, 261.63, 329.63, 392.0], // A C E G
  Dm7: [293.66, 349.23, 440.0, 523.25], // D F A C
  Em7: [329.63, 392.0, 493.88, 587.33], // E G B D

  // Dominant 7th
  G7: [392.0, 493.88, 587.33, 698.46], // G B D F
};

function ChordProgressions() {
  const [progression, setProgression] = useState([
     "Dm7", "Am7", "Cmaj7", "Fmaj7"
  ]);

  const [selectedChord, setSelectedChord] = useState("C");
  const [bpm, setBpm] = useState(120);

  const audioRef = useRef(null);

  function addChord() {
    setProgression([...progression, selectedChord]);
  }

  function removeChord(index) {
    setProgression(
      progression.filter((_, i) => i !== index)
    );
  }

  async function playProgression() {
    if (progression.length === 0) return;

    if (!audioRef.current) {
      audioRef.current = new AudioContext();
    }

    const audio = audioRef.current;
    await audio.resume();

    // One chord lasts four beats.
    const chordDuration = (60 / bpm) * 4;

    progression.forEach((chord, index) => {
      const startTime =
        audio.currentTime + index * chordDuration;

      chords[chord].forEach((frequency) => {
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(
          0.12, startTime + 0.05
        );

        gain.gain.setValueAtTime(
          0.12, startTime + chordDuration - 0.1
        );

        gain.gain.linearRampToValueAtTime(
          0.001, startTime + chordDuration
        );

        oscillator.connect(gain);
        gain.connect(audio.destination);

        oscillator.start(startTime);
        oscillator.stop(startTime + chordDuration);
      });
    });
  }

  return (
    <section>
      <h2>Chord Progression Player</h2>

      <h3>Select Chord</h3>

      <select
        value={selectedChord}
        onChange={(e) => setSelectedChord(e.target.value)}
      >
        {Object.keys(chords).map((chord) => (
          <option key={chord} value={chord}>
            {chord}
          </option>
        ))}
      </select>

      <button onClick={addChord}>
        Add Chord
      </button>

      <h3>Your Progression</h3>

      {progression.map((chord, index) => (
        <button
          key={index}
          onClick={() => removeChord(index)}
        >
          {chord} ×
        </button>
      ))}

      <h3>Tempo Control</h3>

      <label>
        BPM: {bpm}
      </label>

      <input
        type="range"
        min="40"
        max="200"
        value={bpm}
        onChange={(e) => setBpm(Number(e.target.value))}
      />

      <p>{bpm} Beats Per Minute</p>

      <button onClick={playProgression}>
        ▶ Play Progression
      </button>
    </section>
  );
}

export default ChordProgressions;
