import React, { useState, useEffect } from "react";

function MoodTracker() {
  const [mood, setMood] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem("moodHistory")) || [];
    setHistory(savedHistory);
  }, []);

  const saveMood = () => {
    if (!mood) return;
    const newHistory = [...history, { mood, date: new Date().toLocaleDateString() }];
    setHistory(newHistory);
    localStorage.setItem("moodHistory", JSON.stringify(newHistory));
    setMood("");
  };

  return (
    <section>
      <h2>Mood Tracker</h2>
      <input
        type="text"
        placeholder="How are you feeling?"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
      />
      <button onClick={saveMood}>Save Mood</button>
      <ul>
        {history.map((item, index) => (
          <li key={index}>
            {item.date} - {item.mood}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MoodTracker;
