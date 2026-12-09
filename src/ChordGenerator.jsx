
import React, { useState } from "react";

function ChordGenerator() {
  const [root, setRoot] = useState("C");
  const [type, setType] = useState("Major");

  const notes = {
    C: 60,
    D: 62,
    E: 64,
    F: 65,
    G: 67,
    A: 69,
    B: 71
  };

  const intervals = {
    Major: [0, 4, 7],
    Minor: [0, 3, 7],
    Seventh: [0, 4, 7, 10]
  };

  function playChord() {
    const audio = new window.AudioContext();

    const baseNote = notes[root];

    intervals[type].forEach((interval) => {
      const midiNote = baseNote + interval;

      // Convert MIDI note to frequency
      const frequency =
        440 * Math.pow(2, (midiNote - 69) / 12);

      const oscillator = audio.createOscillator();
      const gain = audio.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = frequency;

      oscillator.connect(gain);
      gain.connect(audio.destination);

      const now = audio.currentTime;

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.05);
      gain.gain.linearRampToValueAtTime(0, now + 1.5);

      oscillator.start(now);
      oscillator.stop(now + 1.5);
    });
  }

  return (
    <div>
      <h1>Musical Chord Generator</h1>

      <label>Root Note:</label>

      <select
        value={root}
        onChange={(e) => setRoot(e.target.value)}
      >
        {Object.keys(notes).map((note) => (
          <option key={note} value={note}>
            {note}
          </option>
        ))}
      </select>

      <label>Chord Type:</label>

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        {Object.keys(intervals).map((chord) => (
          <option key={chord} value={chord}>
            {chord}
          </option>
        ))}
      </select>

      <h2>{root} {type}</h2>

      <button onClick={playChord}>
        Play Chord
      </button>
    </div>
  );
}

export default ChordGenerator;
