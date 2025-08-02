import React, { useState, useEffect } from "react";

function DailyJournal() {
  const [entry, setEntry] = useState("");
  const [savedEntries, setSavedEntries] = useState([]);

  useEffect(() => {
    const storedEntries = JSON.parse(localStorage.getItem("journalEntries")) || [];
    setSavedEntries(storedEntries);
  }, []);

  const saveEntry = () => {
    if (!entry.trim()) return;
    const newEntries = [
      ...savedEntries,
      { text: entry, date: new Date().toLocaleDateString() }
    ];
    setSavedEntries(newEntries);
    localStorage.setItem("journalEntries", JSON.stringify(newEntries));
    setEntry("");
  };

  return (
    <section>
      <h2>Daily Journal</h2>
      <textarea
        rows="4"
        placeholder="Write your thoughts..."
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
      />
      <br />
      <button onClick={saveEntry}>Save Entry</button>
      <ul>
        {savedEntries.map((item, index) => (
          <li key={index}>
            <strong>{item.date}:</strong> {item.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default DailyJournal;
