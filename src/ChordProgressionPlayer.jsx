
import React, { useState, useRef } from "react";

const chords = {
  C: [261.63, 329.63, 392.00],
  D: [293.66, 369.99, 440.00],
  E: [329.63, 415.30, 493.88],
  F: [349.23, 440.00, 523.25],
  G: [392.00, 493.88, 587.33],
  A: [440.00, 554.37, 659.25],
  B: [493.88, 622.25, 739.99],

  Am: [220.00, 261.63, 329.63],
  Dm: [293.66, 349.23, 440.00],
  Em: [329.63, 392.00, 493.88],
};

export default function ChordProgressionPlayer() {
  const [progression, setProgression] = useState([
    "C", "G", "Am", "F"
  ]);

  const [selectedChord, setSelectedChord] = useState("C");

  const audioContext = useRef(null);

  function addChord() {
    setProgression([...progression, selectedChord]);
  }

  function removeChord(index) {
    setProgression(
      progression.filter((_, i) => i !== index)
    );
  }

  function playChord(chordName, startTime) {
    const context = audioContext.current;
    const frequencies = chords[chordName];

    frequencies.forEach((frequency) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = frequency;

      gain.gain.setValueAtTime(0.15, startTime);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        startTime + 1.5
      );

      oscillator.connect(gain);
      gain.connect(context.destination);

      oscillator.start(startTime);
      oscillator.stop(startTime + 1.5);
    });
  }

  async function playProgression() {
    if (progression.length === 0) return;

    if (!audioContext.current) {
      audioContext.current = new AudioContext();
    }

    const context = audioContext.current;

    await context.resume();

    progression.forEach((chord, index) => {
      playChord(chord, context.currentTime + index * 1.7);
    });
  }

  return (
    <div style={{
      maxWidth: "600px",
      margin: "30px auto",
      padding: "20px",
      fontFamily: "Arial"
    }}>
      <h2>Chord Progression Player</h2>

      <h3>Choose a Chord</h3>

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

      <div style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap"
      }}>
        {progression.map((chord, index) => (
          <button
            key={index}
            onClick={() => removeChord(index)}
            title="Click to remove"
          >
            {chord} ×
          </button>
        ))}
      </div>

      <br />

      <button onClick={playProgression}>
        ▶ Play Progression
      </button>
    </div>
  );
}
